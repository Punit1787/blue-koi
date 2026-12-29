import * as THREE from "three";

export interface BlueWorldOptions {
  canvas: HTMLCanvasElement;
  reducedMotion?: boolean;
}

export interface BlueWorldController {
  setScrollProgress: (p: number) => void; // 0 = Canopy Hero, 1 = Pond & Koi
  setCurrentSpeed: (s: number) => void;
  triggerRipple: (nx: number, ny: number) => void;
  dispose: () => void;
}

interface LeafInstance {
  mesh: THREE.Mesh;
  basePos: THREE.Vector3;
  phase: number;
  fallSpeed: number;
  swayAmp: number;
  rotSpeed: THREE.Vector3;
  baseScale: number;
  floating: boolean;
}

interface BranchLeafInstance {
  mesh: THREE.Mesh;
  baseRot: THREE.Euler;
  phase: number;
  amp: number;
}

interface KoiInstance {
  group: THREE.Group;
  bodyGeo: THREE.BufferGeometry;
  basePositions: Float32Array;
  pectoralL: THREE.Mesh;
  pectoralR: THREE.Mesh;
  tailFin: THREE.Mesh;
  pos: THREE.Vector3;
  angle: number;
  turnRate: number;
  wpAngle: number;
  phase: number;
  swimPhase: number;
  finPhase: number;
  scale: number;
}

const damp = (current: number, target: number, lambda: number, dt: number) =>
  THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));

function createMapleLeafTexture(colorA: string, colorB: string, veinColor: string): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;

  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.translate(size * 0.5, size * 0.72);

  const drawLobe = (angle: number, len: number, width: number) => {
    ctx.save();
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(width, -len * 0.42, 0, -len);
    ctx.quadraticCurveTo(-width, -len * 0.42, 0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  const grad = ctx.createRadialGradient(0, -40, 8, 0, -70, 145);
  grad.addColorStop(0, colorA);
  grad.addColorStop(0.75, colorB);
  grad.addColorStop(1, colorB);
  ctx.fillStyle = grad;

  drawLobe(0, 138, 28);
  drawLobe(-0.56, 118, 24);
  drawLobe(0.56, 118, 24);
  drawLobe(-1.12, 92, 20);
  drawLobe(1.12, 92, 20);
  drawLobe(-1.72, 58, 14);
  drawLobe(1.72, 58, 14);

  ctx.strokeStyle = colorA;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(4, 24, 10, 44);
  ctx.stroke();

  ctx.strokeStyle = veinColor;
  ctx.globalAlpha = 0.45;
  ctx.lineWidth = 1.6;
  const veinAngles = [0, -0.56, 0.56, -1.12, 1.12, -1.72, 1.72];
  const veinLens = [122, 102, 102, 78, 78, 48, 48];
  veinAngles.forEach((a, i) => {
    ctx.save();
    ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.lineTo(0, -veinLens[i]);
    ctx.stroke();
    ctx.restore();
  });

  ctx.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createCurvedLeafGeometry(): THREE.PlaneGeometry {
  const geo = new THREE.PlaneGeometry(0.92, 0.92, 5, 5);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const cup = (x * x + y * y) * 0.24 - Math.sin((y + 0.46) * 2.4) * 0.04;
    pos.setZ(i, cup);
  }
  geo.computeVertexNormals();
  return geo;
}

function createPondBedTexture(): THREE.CanvasTexture {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;

  const grad = ctx.createRadialGradient(size / 2, size / 2, 20, size / 2, size / 2, size * 0.72);
  grad.addColorStop(0, "#0b2459");
  grad.addColorStop(0.55, "#06163a");
  grad.addColorStop(1, "#020816");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  let seed = 42;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 120; i++) {
    const x = rnd() * size;
    const y = rnd() * size;
    const r = 8 + rnd() * 24;
    ctx.fillStyle = `rgba(${14 + Math.floor(rnd() * 18)}, ${40 + Math.floor(rnd() * 32)}, ${98 + Math.floor(rnd() * 48)}, ${0.18 + rnd() * 0.22})`;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * (0.62 + rnd() * 0.35), rnd() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createKoiSkinTexture(primary: string, spot: string): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext("2d")!;
  const grad = ctx.createLinearGradient(0, 0, 256, 0);
  grad.addColorStop(0, "#eef6ff");
  grad.addColorStop(0.45, primary);
  grad.addColorStop(1, "#0a225c");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 128);

  ctx.fillStyle = spot;
  ctx.beginPath();
  ctx.ellipse(72, 64, 34, 24, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(148, 52, 42, 22, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(202, 74, 22, 16, 0.3, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createKoiBodyGeometry(): { geo: THREE.BufferGeometry; base: Float32Array } {
  const rings = 24;
  const segs = 12;
  const len = 1.9;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= rings; i++) {
    const t = i / rings;
    const z = (0.5 - t) * len;
    const w = Math.sin(Math.pow(t, 0.62) * Math.PI) * 0.29 * (1 - t * 0.32) + 0.015;
    const h = Math.sin(Math.pow(t, 0.68) * Math.PI) * 0.22 * (1 - t * 0.25) + 0.012;

    for (let j = 0; j <= segs; j++) {
      const a = (j / segs) * Math.PI * 2;
      positions.push(Math.cos(a) * w, Math.sin(a) * h, z);
      uvs.push(t, j / segs);
    }
  }

  for (let i = 0; i < rings; i++) {
    for (let j = 0; j < segs; j++) {
      const a = i * (segs + 1) + j;
      const b = a + segs + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }

  const geo = new THREE.BufferGeometry();
  const posArr = new Float32Array(positions);
  geo.setAttribute("position", new THREE.BufferAttribute(posArr, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return { geo, base: posArr.slice() };
}

export function initBlueWorld({ canvas, reducedMotion = false }: BlueWorldOptions): BlueWorldController {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#040d24");
  scene.fog = new THREE.FogExp2("#040d24", 0.042);

  const camera = new THREE.PerspectiveCamera(44, 16 / 9, 0.1, 80);
  camera.position.set(0, 2.2, 10.5);
  camera.lookAt(0, 0.6, 0);

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  scene.add(new THREE.HemisphereLight("#b8d7ff", "#091b47", 1.15));
  const keyLight = new THREE.DirectionalLight("#e6f2ff", 1.65);
  keyLight.position.set(-4, 11, 7);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight("#4f90ff", 0.9);
  rimLight.position.set(6, 5, -5);
  scene.add(rimLight);

  // 1. Pond Bed
  const bedTex = createPondBedTexture();
  textures.push(bedTex);
  const bedGeo = new THREE.PlaneGeometry(30, 24);
  geometries.push(bedGeo);
  const bedMat = new THREE.MeshStandardMaterial({ map: bedTex, roughness: 0.95 });
  materials.push(bedMat);
  const bed = new THREE.Mesh(bedGeo, bedMat);
  bed.rotation.x = -Math.PI / 2;
  bed.position.y = -1.65;
  scene.add(bed);

  // 2. Translucent 92x92 GLSL Rippling Water Surface
  const MAX_RIPPLES = 6;
  const rippleArray = Array.from({ length: MAX_RIPPLES }, () => new THREE.Vector4(0, 0, -100, 0));

  const waterGeo = new THREE.PlaneGeometry(30, 24, 92, 92);
  waterGeo.rotateX(-Math.PI / 2);
  geometries.push(waterGeo);

  const waterMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uRipples: { value: rippleArray },
      uDeep: { value: new THREE.Color("#071c4a") },
      uShallow: { value: new THREE.Color("#1f5ad6") },
      uHighlight: { value: new THREE.Color("#dceaff") },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform vec4 uRipples[${MAX_RIPPLES}];
      varying vec3 vWorldPos;
      varying float vWave;
      void main() {
        vec3 p = position;
        float w = sin(p.x * 0.55 + uTime * 0.72) * 0.045
                + cos(p.z * 0.62 - uTime * 0.58) * 0.04;
        for (int i = 0; i < ${MAX_RIPPLES}; i++) {
          vec4 r = uRipples[i];
          float age = uTime - r.z;
          if (age > 0.0 && age < 4.5 && r.w > 0.0) {
            float d = length(p.xz - r.xy);
            float front = age * 2.4;
            float env = exp(-pow((d - front) * 1.15, 2.0)) * exp(-age * 0.65) * r.w;
            w += sin((d - front) * 10.5) * env * 0.14;
          }
        }
        p.y += w;
        vWave = w;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uDeep;
      uniform vec3 uShallow;
      uniform vec3 uHighlight;
      uniform vec4 uRipples[${MAX_RIPPLES}];
      varying vec3 vWorldPos;
      varying float vWave;
      void main() {
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(viewDir, vec3(0.0, 1.0, 0.0)), 0.0), 2.8);
        float caustic = sin(vWorldPos.x * 1.4 + uTime * 0.5) * cos(vWorldPos.z * 1.6 - uTime * 0.45);
        float ringGlow = 0.0;
        for (int i = 0; i < ${MAX_RIPPLES}; i++) {
          vec4 r = uRipples[i];
          float age = uTime - r.z;
          if (age > 0.0 && age < 4.5 && r.w > 0.0) {
            float d = length(vWorldPos.xz - r.xy);
            float front = age * 2.4;
            float env = exp(-pow((d - front) * 1.8, 2.0)) * exp(-age * 0.72) * r.w;
            ringGlow += env * 0.55;
          }
        }
        vec3 col = mix(uDeep, uShallow, clamp(0.28 + fresnel * 0.55 + caustic * 0.09 + vWave * 2.0, 0.0, 1.0));
        col = mix(col, uHighlight, clamp(ringGlow + fresnel * 0.28, 0.0, 0.72));
        float alpha = clamp(0.56 + fresnel * 0.22 + ringGlow * 0.2, 0.5, 0.86);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
  materials.push(waterMat);
  const water = new THREE.Mesh(waterGeo, waterMat);
  scene.add(water);

  // 3. Three Sculpted 3D Blue Koi Fish
  const finGeo = new THREE.ShapeGeometry(
    (() => {
      const s = new THREE.Shape();
      s.moveTo(0, 0);
      s.quadraticCurveTo(0.28, 0.24, 0.46, 0.05);
      s.quadraticCurveTo(0.32, -0.22, 0, -0.06);
      return s;
    })()
  );
  geometries.push(finGeo);

  const tailGeo = new THREE.ShapeGeometry(
    (() => {
      const s = new THREE.Shape();
      s.moveTo(0, 0);
      s.quadraticCurveTo(-0.34, 0.3, -0.58, 0.22);
      s.quadraticCurveTo(-0.36, 0, -0.58, -0.22);
      s.quadraticCurveTo(-0.34, -0.3, 0, 0);
      return s;
    })()
  );
  tailGeo.rotateY(Math.PI / 2);
  geometries.push(tailGeo);

  const finMat = new THREE.MeshStandardMaterial({
    color: "#bfdbfe",
    transparent: true,
    opacity: 0.62,
    side: THREE.DoubleSide,
    roughness: 0.3,
  });
  materials.push(finMat);

  const koiConfigs = [
    { primary: "#2563eb", spot: "#dbeafe", phase: 0.0, scale: 1.08, y: -0.68 },
    { primary: "#1d4ed8", spot: "#93c5fd", phase: 2.15, scale: 0.94, y: -0.82 },
    { primary: "#3b82f6", spot: "#eff6ff", phase: 4.2, scale: 0.86, y: -0.58 },
  ];

  const koiList: KoiInstance[] = koiConfigs.map((cfg) => {
    const group = new THREE.Group();
    const { geo, base } = createKoiBodyGeometry();
    geometries.push(geo);
    const tex = createKoiSkinTexture(cfg.primary, cfg.spot);
    textures.push(tex);
    const bodyMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.36, metalness: 0.06 });
    materials.push(bodyMat);

    group.add(new THREE.Mesh(geo, bodyMat));

    const pectoralL = new THREE.Mesh(finGeo, finMat);
    pectoralL.position.set(0.22, -0.04, 0.35);
    pectoralL.rotation.set(Math.PI * 0.45, 0.25, 0.15);
    group.add(pectoralL);

    const pectoralR = new THREE.Mesh(finGeo, finMat);
    pectoralR.position.set(-0.22, -0.04, 0.35);
    pectoralR.rotation.set(Math.PI * 0.45, Math.PI - 0.25, -0.15);
    group.add(pectoralR);

    const tailFin = new THREE.Mesh(tailGeo, finMat);
    tailFin.position.set(0, 0, -0.92);
    group.add(tailFin);

    group.scale.setScalar(cfg.scale);
    group.position.set(Math.cos(cfg.phase) * 3.5, cfg.y, Math.sin(cfg.phase) * 2.2);
    scene.add(group);

    return {
      group,
      bodyGeo: geo,
      basePositions: base,
      pectoralL,
      pectoralR,
      tailFin,
      pos: group.position.clone(),
      angle: cfg.phase,
      turnRate: 0,
      wpAngle: cfg.phase,
      phase: cfg.phase,
      swimPhase: cfg.phase,
      finPhase: cfg.phase * 0.7,
      scale: cfg.scale,
    };
  });

  // 4. Sculpted 3D Blue Maple Leaves (58 tumbling + 18 floating wave-synced)
  const leafPalette = [
    ["#0A225C", "#1D4ED8", "#7FB2FF"],
    ["#12368A", "#3B82F6", "#BFDBFE"],
    ["#1E52C4", "#7BB0FF", "#EFF6FF"],
    ["#2B6BF3", "#A6CEFF", "#FFFFFF"],
    ["#4B89FF", "#CFE2FF", "#FFFFFF"],
  ];

  const leafGeo = createCurvedLeafGeometry();
  geometries.push(leafGeo);

  const leafMats = leafPalette.map(([a, b, v]) => {
    const tex = createMapleLeafTexture(a, b, v);
    textures.push(tex);
    const mat = new THREE.MeshStandardMaterial({
      map: tex,
      alphaTest: 0.35,
      side: THREE.DoubleSide,
      roughness: 0.56,
      metalness: 0.04,
    });
    materials.push(mat);
    return mat;
  });

  const leaves: LeafInstance[] = [];
  for (let i = 0; i < 58; i++) {
    const mesh = new THREE.Mesh(leafGeo, leafMats[i % leafMats.length]);
    const x = (Math.random() - 0.5) * 18;
    const y = 0.6 + Math.random() * 6.8;
    const z = (Math.random() - 0.5) * 10;
    const baseScale = 0.42 + Math.random() * 0.54;
    mesh.position.set(x, y, z);
    mesh.scale.setScalar(baseScale);
    mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
    scene.add(mesh);
    leaves.push({
      mesh,
      basePos: new THREE.Vector3(x, y, z),
      phase: Math.random() * Math.PI * 2,
      fallSpeed: 0.32 + Math.random() * 0.42,
      swayAmp: 0.48 + Math.random() * 0.68,
      rotSpeed: new THREE.Vector3(
        (Math.random() - 0.5) * 1.1,
        (Math.random() - 0.5) * 1.2,
        (Math.random() - 0.5) * 0.9
      ),
      baseScale,
      floating: false,
    });
  }

  for (let i = 0; i < 18; i++) {
    const mesh = new THREE.Mesh(leafGeo, leafMats[(i + 2) % leafMats.length]);
    const x = (Math.random() - 0.5) * 14;
    const z = (Math.random() - 0.5) * 9;
    const baseScale = 0.52 + Math.random() * 0.36;
    mesh.position.set(x, 0.03, z);
    mesh.rotation.set(-Math.PI / 2, 0, Math.random() * Math.PI * 2);
    mesh.scale.setScalar(baseScale);
    scene.add(mesh);
    leaves.push({
      mesh,
      basePos: new THREE.Vector3(x, 0.03, z),
      phase: Math.random() * Math.PI * 2,
      fallSpeed: 0,
      swayAmp: 0.25 + Math.random() * 0.25,
      rotSpeed: new THREE.Vector3(0, 0, (Math.random() - 0.5) * 0.14),
      baseScale,
      floating: true,
    });
  }

  // 5. Minimal Delicate Branches + Gently Swaying Anchored Leaves (no giant tree)
  const branchMat = new THREE.MeshStandardMaterial({ color: "#09183B", roughness: 0.9 });
  materials.push(branchMat);

  const branchLeaves: BranchLeafInstance[] = [];
  const branchCurves = [
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-9.5, 6.2, -1.5),
      new THREE.Vector3(-5.2, 5.1, -0.4),
      new THREE.Vector3(-2.1, 4.4, 0.2),
    ]),
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(9.8, 6.0, -2.0),
      new THREE.Vector3(5.6, 4.8, -0.5),
      new THREE.Vector3(2.4, 4.2, 0.8),
    ]),
  ];

  branchCurves.forEach((curve, bIdx) => {
    const bGeo = new THREE.TubeGeometry(curve, 18, 0.14, 7, false);
    geometries.push(bGeo);
    scene.add(new THREE.Mesh(bGeo, branchMat));

    for (let k = 0; k < 9; k++) {
      const pt = curve.getPoint(0.25 + (k / 9) * 0.72);
      const lMesh = new THREE.Mesh(leafGeo, leafMats[k % leafMats.length]);
      lMesh.scale.setScalar(0.85 + (k % 3) * 0.28);
      lMesh.position.set(
        pt.x + Math.sin(k * 4.2) * 0.9,
        pt.y + Math.cos(k * 3.1) * 0.65,
        pt.z + Math.sin(k * 2.5) * 0.85
      );
      const baseRot = new THREE.Euler(k * 0.4, k * 0.9, k * 0.5);
      lMesh.rotation.copy(baseRot);
      scene.add(lMesh);
      branchLeaves.push({
        mesh: lMesh,
        baseRot,
        phase: bIdx * 2.1 + k * 0.75,
        amp: 0.045 + (k % 3) * 0.02,
      });
    }
  });

  // Interaction state
  let scrollProgress = 0;
  let smoothScroll = 0;
  let currentSpeed = 1.0;
  let smoothCurrent = 1.0;
  let time = 0;
  let raf = 0;
  let rippleIdx = 0;

  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2(99, 99);
  const smoothCamMouse = new THREE.Vector2(0, 0);
  const hitPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const hitPt = new THREE.Vector3();

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(rect.width, 1);
    const h = Math.max(rect.height, 1);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  const addRippleAtNdc = (nx: number, ny: number, strength = 1.0) => {
    pointerNdc.set(nx, ny);
    raycaster.setFromCamera(pointerNdc, camera);
    if (raycaster.ray.intersectPlane(hitPlane, hitPt)) {
      rippleArray[rippleIdx].set(hitPt.x, hitPt.z, time, strength);
      rippleIdx = (rippleIdx + 1) % MAX_RIPPLES;
    }
  };

  const onMove = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
    pointerNdc.set(nx, ny);
  };
  const onDown = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
    addRippleAtNdc(nx, ny, 1.0);
  };

  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerdown", onDown, { passive: true });

  const renderFrame = (dt: number) => {
    if (!reducedMotion) time += dt;
    smoothScroll = damp(smoothScroll, scrollProgress, 4.8, dt);
    smoothCurrent = damp(smoothCurrent, currentSpeed, 3.6, dt);
    waterMat.uniforms.uTime.value = time;

    const j = Math.min(1, Math.max(0, smoothScroll));
    const ease = j * j * (3 - 2 * j);

    if (pointerNdc.x < 10) {
      smoothCamMouse.x = damp(smoothCamMouse.x, pointerNdc.x, 3.0, dt);
      smoothCamMouse.y = damp(smoothCamMouse.y, pointerNdc.y, 3.0, dt);
    }

    camera.position.set(
      smoothCamMouse.x * 1.15,
      THREE.MathUtils.lerp(2.65, 6.2, ease) + smoothCamMouse.y * 0.35,
      THREE.MathUtils.lerp(10.6, 5.8, ease)
    );
    camera.lookAt(0, THREE.MathUtils.lerp(1.5, -0.55, ease), THREE.MathUtils.lerp(-0.5, 0.25, ease));

    // Silky phase-continuous 3D Blue Koi swimming, turn curvature & banking
    koiList.forEach((fish, idx) => {
      fish.wpAngle += dt * (0.24 + idx * 0.04) * (0.65 + smoothCurrent * 0.42);
      const rx = idx === 0 ? 4.3 : idx === 1 ? 3.7 : 3.1;
      const rz = idx === 0 ? 2.7 : idx === 1 ? 2.3 : 2.5;
      const tx = Math.cos(fish.wpAngle + idx * 0.9) * rx;
      const tz = Math.sin(fish.wpAngle * 1.12 + idx * 1.4) * rz;

      const dx = tx - fish.pos.x;
      const dz = tz - fish.pos.z;
      const desiredAngle = Math.atan2(dx, dz);
      let diff = desiredAngle - fish.angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;

      fish.turnRate = damp(fish.turnRate, diff, 3.2, dt);
      fish.angle += diff * Math.min(1, dt * 1.8);
      const spd = (0.72 + smoothCurrent * 0.42) * fish.scale;
      fish.pos.x += Math.sin(fish.angle) * spd * dt;
      fish.pos.z += Math.cos(fish.angle) * spd * dt;

      fish.group.position.copy(fish.pos);
      fish.group.rotation.y = fish.angle;
      fish.group.rotation.z = -fish.turnRate * 0.24;

      fish.swimPhase += dt * (3.2 + smoothCurrent * 1.5);
      fish.finPhase += dt * (2.6 + smoothCurrent * 0.9);
      fish.pectoralL.rotation.z = 0.15 + Math.sin(fish.finPhase) * 0.22;
      fish.pectoralR.rotation.z = -0.15 - Math.sin(fish.finPhase + 0.3) * 0.22;
      fish.tailFin.rotation.y = Math.sin(fish.swimPhase - 2.4) * 0.38;

      const attr = fish.bodyGeo.attributes.position as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      for (let i = 0; i < arr.length; i += 3) {
        const bx = fish.basePositions[i];
        const bz = fish.basePositions[i + 2];
        const tailT = THREE.MathUtils.clamp((0.95 - bz) / 1.9, 0, 1);
        const wave = Math.sin(fish.swimPhase - tailT * 4.2) * (0.04 + tailT * tailT * 0.22);
        arr[i] = bx + wave + fish.turnRate * tailT * tailT * 0.18;
      }
      attr.needsUpdate = true;
    });

    const breeze = Math.sin(time * 0.38) * 0.28 + Math.cos(time * 0.21) * 0.16;
    leaves.forEach((leaf) => {
      if (leaf.floating) {
        const lx = leaf.basePos.x + Math.sin(time * 0.36 + leaf.phase) * leaf.swayAmp + breeze * 0.3;
        const lz = leaf.basePos.z + Math.cos(time * 0.28 + leaf.phase * 1.2) * leaf.swayAmp * 0.7;
        const wy = Math.sin(lx * 0.55 + time * 0.72) * 0.045 + Math.cos(lz * 0.62 - time * 0.58) * 0.04;
        leaf.mesh.position.set(lx, wy + 0.035, lz);
        leaf.mesh.rotation.z += leaf.rotSpeed.z * dt * (reducedMotion ? 0 : 1);
      } else {
        if (!reducedMotion) {
          leaf.mesh.position.y -= leaf.fallSpeed * (0.55 + smoothCurrent * 0.45) * dt;
          if (leaf.mesh.position.y < -0.25) leaf.mesh.position.y = 7.4;
          leaf.mesh.rotation.x += leaf.rotSpeed.x * dt;
          leaf.mesh.rotation.y += leaf.rotSpeed.y * dt;
          leaf.mesh.rotation.z += leaf.rotSpeed.z * dt;
        }
        const hNorm = THREE.MathUtils.clamp((leaf.mesh.position.y + 0.1) / 7.5, 0, 1);
        const fade = THREE.MathUtils.smoothstep(hNorm, 0, 0.14) * (1 - THREE.MathUtils.smoothstep(hNorm, 0.86, 1));
        leaf.mesh.scale.setScalar(leaf.baseScale * Math.max(0.01, fade));
        const pendulum = Math.sin(time * 0.82 + leaf.phase) * leaf.swayAmp + Math.cos(time * 0.39 + leaf.phase * 1.7) * leaf.swayAmp * 0.45;
        leaf.mesh.position.x = leaf.basePos.x + pendulum + breeze;
      }
    });

    branchLeaves.forEach((bl) => {
      const sway = Math.sin(time * 0.9 + bl.phase) * bl.amp + Math.cos(time * 0.45 + bl.phase * 1.3) * bl.amp * 0.5;
      bl.mesh.rotation.x = bl.baseRot.x + sway * 0.8;
      bl.mesh.rotation.z = bl.baseRot.z + sway;
    });

    renderer.render(scene, camera);
  };

  let lastTs = performance.now();
  const loop = (now: number) => {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
    lastTs = now;
    renderFrame(dt);
    raf = requestAnimationFrame(loop);
  };
  renderFrame(0.016);
  if (!reducedMotion) raf = requestAnimationFrame(loop);

  return {
    setScrollProgress(p) {
      scrollProgress = THREE.MathUtils.clamp(p, 0, 1.15);
      if (reducedMotion) renderFrame(0);
    },
    setCurrentSpeed(s) {
      currentSpeed = THREE.MathUtils.clamp(s, 0.1, 3.0);
    },
    triggerRipple(nx, ny) {
      addRippleAtNdc(nx * 2 - 1, -(ny * 2 - 1), 1.0);
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
    },
  };
}
