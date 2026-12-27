"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  BlueBlossom,
  BlueLeaf,
  GoldBlossom,
  GoldLeaf,
  WhiteBlossom,
  WhiteLeaf,
} from "./botanicals";

type BotanicalKind =
  | "blue-leaf"
  | "white-leaf"
  | "gold-leaf"
  | "white-blossom"
  | "blue-blossom"
  | "gold-blossom";

interface BotanicalItem {
  id: string;
  kind: BotanicalKind;
  /** Anchor coordinates as percentage of viewport (0–100) */
  x: number;
  y: number;
  /** Base rendered width in pixels */
  size: number;
  rotation: number;
  opacity: number;
  /** Show on mobile (< 768px) */
  mobile: boolean;
  /** Mobile overrides for cleaner framing */
  mobileX?: number;
  mobileY?: number;
  mobileSize?: number;
  /** Depth multiplier affects ambient drift speed and repulsion */
  depth: number;
  phase: number;
  freqX: number;
  freqY: number;
  driftAmpX: number;
  driftAmpY: number;
  rotAmp: number;
}

const BOTANICAL_ITEMS: BotanicalItem[] = [
  // Top-left & upper frame
  {
    id: "b1",
    kind: "gold-leaf",
    x: 11,
    y: 16,
    size: 56,
    rotation: -28,
    opacity: 0.88,
    mobile: true,
    mobileX: 14,
    mobileY: 16,
    mobileSize: 42,
    depth: 1.0,
    phase: 0.4,
    freqX: 0.24,
    freqY: 0.19,
    driftAmpX: 20,
    driftAmpY: 14,
    rotAmp: 12,
  },
  {
    id: "b2",
    kind: "white-blossom",
    x: 21,
    y: 11,
    size: 28,
    rotation: 16,
    opacity: 0.86,
    mobile: false,
    depth: 0.85,
    phase: 1.7,
    freqX: 0.28,
    freqY: 0.22,
    driftAmpX: 16,
    driftAmpY: 11,
    rotAmp: 18,
  },
  {
    id: "b3",
    kind: "blue-leaf",
    x: 34,
    y: 22,
    size: 62,
    rotation: 18,
    opacity: 0.72,
    mobile: false,
    depth: 0.75,
    phase: 2.3,
    freqX: 0.19,
    freqY: 0.23,
    driftAmpX: 18,
    driftAmpY: 12,
    rotAmp: 10,
  },
  // Top-right & right pond current
  {
    id: "b4",
    kind: "white-leaf",
    x: 72,
    y: 15,
    size: 60,
    rotation: -14,
    opacity: 0.85,
    mobile: true,
    mobileX: 82,
    mobileY: 19,
    mobileSize: 44,
    depth: 1.05,
    phase: 3.1,
    freqX: 0.21,
    freqY: 0.26,
    driftAmpX: 24,
    driftAmpY: 15,
    rotAmp: 14,
  },
  {
    id: "b5",
    kind: "gold-blossom",
    x: 84,
    y: 12,
    size: 24,
    rotation: 24,
    opacity: 0.9,
    mobile: false,
    depth: 0.9,
    phase: 4.0,
    freqX: 0.3,
    freqY: 0.21,
    driftAmpX: 14,
    driftAmpY: 12,
    rotAmp: 20,
  },
  {
    id: "b6",
    kind: "blue-blossom",
    x: 88,
    y: 34,
    size: 32,
    rotation: -12,
    opacity: 0.8,
    mobile: true,
    mobileX: 86,
    mobileY: 38,
    mobileSize: 26,
    depth: 0.95,
    phase: 0.9,
    freqX: 0.25,
    freqY: 0.27,
    driftAmpX: 18,
    driftAmpY: 16,
    rotAmp: 16,
  },
  {
    id: "b7",
    kind: "blue-leaf",
    x: 79,
    y: 54,
    size: 68,
    rotation: 138,
    opacity: 0.78,
    mobile: false,
    depth: 1.1,
    phase: 5.2,
    freqX: 0.2,
    freqY: 0.18,
    driftAmpX: 22,
    driftAmpY: 16,
    rotAmp: 11,
  },
  {
    id: "b8",
    kind: "gold-leaf",
    x: 91,
    y: 69,
    size: 52,
    rotation: 42,
    opacity: 0.84,
    mobile: true,
    mobileX: 84,
    mobileY: 74,
    mobileSize: 40,
    depth: 0.9,
    phase: 2.8,
    freqX: 0.23,
    freqY: 0.2,
    driftAmpX: 19,
    driftAmpY: 13,
    rotAmp: 13,
  },
  {
    id: "b9",
    kind: "white-blossom",
    x: 68,
    y: 37,
    size: 26,
    rotation: -32,
    opacity: 0.76,
    mobile: false,
    depth: 0.8,
    phase: 1.1,
    freqX: 0.27,
    freqY: 0.24,
    driftAmpX: 16,
    driftAmpY: 14,
    rotAmp: 19,
  },
  // Lower frame & edges (avoiding headline center-left zone)
  {
    id: "b10",
    kind: "white-leaf",
    x: 16,
    y: 80,
    size: 58,
    rotation: 26,
    opacity: 0.82,
    mobile: true,
    mobileX: 18,
    mobileY: 78,
    mobileSize: 44,
    depth: 1.0,
    phase: 3.7,
    freqX: 0.22,
    freqY: 0.19,
    driftAmpX: 22,
    driftAmpY: 14,
    rotAmp: 12,
  },
  {
    id: "b11",
    kind: "blue-blossom",
    x: 29,
    y: 74,
    size: 26,
    rotation: 45,
    opacity: 0.78,
    mobile: false,
    depth: 0.85,
    phase: 5.8,
    freqX: 0.26,
    freqY: 0.23,
    driftAmpX: 17,
    driftAmpY: 12,
    rotAmp: 17,
  },
  {
    id: "b12",
    kind: "gold-blossom",
    x: 41,
    y: 86,
    size: 22,
    rotation: -18,
    opacity: 0.84,
    mobile: false,
    depth: 0.78,
    phase: 1.9,
    freqX: 0.29,
    freqY: 0.22,
    driftAmpX: 15,
    driftAmpY: 10,
    rotAmp: 22,
  },
  {
    id: "b13",
    kind: "white-blossom",
    x: 64,
    y: 78,
    size: 30,
    rotation: 12,
    opacity: 0.86,
    mobile: true,
    mobileX: 52,
    mobileY: 84,
    mobileSize: 24,
    depth: 0.95,
    phase: 4.5,
    freqX: 0.24,
    freqY: 0.2,
    driftAmpX: 18,
    driftAmpY: 12,
    rotAmp: 16,
  },
  {
    id: "b14",
    kind: "blue-leaf",
    x: 75,
    y: 84,
    size: 56,
    rotation: -42,
    opacity: 0.74,
    mobile: false,
    depth: 0.82,
    phase: 0.2,
    freqX: 0.18,
    freqY: 0.24,
    driftAmpX: 20,
    driftAmpY: 13,
    rotAmp: 10,
  },
  {
    id: "b15",
    kind: "gold-leaf",
    x: 56,
    y: 26,
    size: 46,
    rotation: 64,
    opacity: 0.68,
    mobile: false,
    depth: 0.72,
    phase: 2.1,
    freqX: 0.22,
    freqY: 0.21,
    driftAmpX: 17,
    driftAmpY: 11,
    rotAmp: 14,
  },
];

function renderBotanical(kind: BotanicalKind) {
  switch (kind) {
    case "blue-leaf":
      return <BlueLeaf className="block h-auto w-full" />;
    case "white-leaf":
      return <WhiteLeaf className="block h-auto w-full" />;
    case "gold-leaf":
      return <GoldLeaf className="block h-auto w-full" />;
    case "white-blossom":
      return <WhiteBlossom className="block h-auto w-full" />;
    case "blue-blossom":
      return <BlueBlossom className="block h-auto w-full" />;
    case "gold-blossom":
      return <GoldBlossom className="block h-auto w-full" />;
  }
}

interface LeafState {
  el: HTMLDivElement;
  item: BotanicalItem;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  oRot: number;
  vRot: number;
  lastRippleTime: number;
  active: boolean;
}

const MAX_RIPPLES = 18;
const REPULSION_RADIUS_DESKTOP = 175;
const REPULSION_RADIUS_MOBILE = 120;

export function FloatingBotanicals() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rippleLayerRef = useRef<HTMLDivElement>(null);
  const leafRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    const rippleLayer = rippleLayerRef.current;
    if (!container || !rippleLayer) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        motionOk: "(prefers-reduced-motion: no-preference)",
        isMobile: "(max-width: 767px)",
      },
      (context) => {
        const { motionOk, isMobile } = context.conditions ?? {
          motionOk: false,
          isMobile: false,
        };

        // Reset static positioning on every breakpoint change
        const states: LeafState[] = [];
        BOTANICAL_ITEMS.forEach((item, index) => {
          const el = leafRefs.current[index];
          if (!el) return;

          const visible = !isMobile || item.mobile;
          el.style.left = `${isMobile && item.mobileX !== undefined ? item.mobileX : item.x}%`;
          el.style.top = `${isMobile && item.mobileY !== undefined ? item.mobileY : item.y}%`;
          el.style.width = `${isMobile && item.mobileSize !== undefined ? item.mobileSize : item.size}px`;
          el.style.opacity = visible ? String(item.opacity) : "0";
          el.style.transform = `translate3d(-50%, -50%, 0) rotate(${item.rotation}deg)`;

          states.push({
            el,
            item,
            ox: 0,
            oy: 0,
            vx: 0,
            vy: 0,
            oRot: 0,
            vRot: 0,
            lastRippleTime: 0,
            active: visible,
          });
        });

        // Respect reduced motion strictly: keep serene static arrangement, no ticker/ripples
        if (!motionOk) {
          return () => {
            rippleLayer.innerHTML = "";
          };
        }

        const pointer = { x: -9999, y: -9999, px: -9999, py: -9999, active: false };
        const activeRipples: HTMLSpanElement[] = [];

        const spawnRipple = (x: number, y: number, strength = 1) => {
          if (activeRipples.length >= MAX_RIPPLES) {
            const oldest = activeRipples.shift();
            if (oldest) {
              gsap.killTweensOf(oldest);
              oldest.remove();
            }
          }

          const ripple = document.createElement("span");
          const size = Math.round((46 + strength * 26) * (isMobile ? 0.8 : 1));
          ripple.className = "pond-ripple";
          ripple.style.left = `${x}px`;
          ripple.style.top = `${y}px`;
          ripple.style.width = `${size}px`;
          ripple.style.height = `${size}px`;
          rippleLayer.appendChild(ripple);
          activeRipples.push(ripple);

          gsap.fromTo(
            ripple,
            {
              xPercent: -50,
              yPercent: -50,
              scale: 0.28,
              opacity: Math.min(0.48, 0.28 + strength * 0.18),
            },
            {
              xPercent: -50,
              yPercent: -50,
              scale: 2.35 + strength * 0.55,
              opacity: 0,
              duration: 1.35 + strength * 0.35,
              ease: "power2.out",
              onComplete: () => {
                const idx = activeRipples.indexOf(ripple);
                if (idx !== -1) activeRipples.splice(idx, 1);
                ripple.remove();
              },
            }
          );
        };

        const handlePointerMove = (e: PointerEvent) => {
          pointer.px = pointer.active ? pointer.x : e.clientX;
          pointer.py = pointer.active ? pointer.y : e.clientY;
          pointer.x = e.clientX;
          pointer.y = e.clientY;
          pointer.active = true;
        };

        const handlePointerLeave = () => {
          pointer.active = false;
          pointer.x = -9999;
          pointer.y = -9999;
        };

        window.addEventListener("pointermove", handlePointerMove, { passive: true });
        document.addEventListener("pointerleave", handlePointerLeave);
        window.addEventListener("blur", handlePointerLeave);

        const startTime = performance.now();
        const radius = isMobile ? REPULSION_RADIUS_MOBILE : REPULSION_RADIUS_DESKTOP;
        const radiusSq = radius * radius;

        const tick = () => {
          const now = performance.now();
          const t = (now - startTime) * 0.001;
          const rect = container.getBoundingClientRect();
          const vw = rect.width || window.innerWidth;
          const vh = rect.height || window.innerHeight;
          const pvx = pointer.active ? pointer.x - pointer.px : 0;
          const pvy = pointer.active ? pointer.y - pointer.py : 0;
          const pointerSpeed = Math.hypot(pvx, pvy);

          for (let i = 0; i < states.length; i++) {
            const s = states[i];
            if (!s.active) continue;

            const { item } = s;
            const anchorXPct = isMobile && item.mobileX !== undefined ? item.mobileX : item.x;
            const anchorYPct = isMobile && item.mobileY !== undefined ? item.mobileY : item.y;

            // Slow multi-harmonic pond current drift
            const driftX =
              Math.sin(t * item.freqX + item.phase) * item.driftAmpX +
              Math.sin(t * item.freqX * 0.45 + item.phase * 1.7) * (item.driftAmpX * 0.35);
            const driftY =
              Math.cos(t * item.freqY + item.phase * 0.8) * item.driftAmpY +
              Math.sin(t * item.freqY * 0.55 + item.phase) * (item.driftAmpY * 0.28);
            const driftRot = Math.sin(t * (item.freqX * 0.72) + item.phase * 1.3) * item.rotAmp;

            const baseX = (anchorXPct / 100) * vw;
            const baseY = (anchorYPct / 100) * vh;
            const curX = baseX + driftX + s.ox;
            const curY = baseY + driftY + s.oy;

            // Repel softly from cursor when within pond wake radius
            if (pointer.active) {
              const dx = curX - (pointer.x - rect.left);
              const dy = curY - (pointer.y - rect.top);
              const distSq = dx * dx + dy * dy;

              if (distSq < radiusSq && distSq > 0.01) {
                const dist = Math.sqrt(distSq);
                const falloff = 1 - dist / radius;
                const nx = dx / dist;
                const ny = dy / dist;
                const boost = 1 + Math.min(pointerSpeed * 0.045, 1.35);
                const force = falloff * falloff * 1.35 * item.depth * boost;

                s.vx += nx * force;
                s.vy += ny * force;
                // Gentle swirling torque from passing wake
                s.vRot += (nx * pvy - ny * pvx) * 0.008 * falloff + (nx > 0 ? 0.14 : -0.14) * falloff;

                // Emit expanding water ripple where the leaf is disturbed
                if (now - s.lastRippleTime > 310 && (falloff > 0.24 || pointerSpeed > 4)) {
                  s.lastRippleTime = now;
                  spawnRipple(curX, curY, Math.min(1.2, 0.45 + falloff * 0.9));
                }
              }
            }

            // Soft spring return + viscous water damping
            s.vx += -s.ox * 0.016;
            s.vy += -s.oy * 0.016;
            s.vx *= 0.92;
            s.vy *= 0.92;
            s.ox += s.vx;
            s.oy += s.vy;

            s.vRot += -s.oRot * 0.022;
            s.vRot *= 0.91;
            s.oRot += s.vRot;

            // Secondary trailing ripple when a pushed leaf glides fast through water
            const leafSpeed = Math.hypot(s.vx, s.vy);
            if (leafSpeed > 2.4 && now - s.lastRippleTime > 420) {
              s.lastRippleTime = now;
              spawnRipple(curX, curY, Math.min(1.0, leafSpeed * 0.24));
            }

            const totalX = driftX + s.ox;
            const totalY = driftY + s.oy;
            const totalRot = item.rotation + driftRot + s.oRot;

            s.el.style.transform = `translate3d(calc(-50% + ${totalX.toFixed(2)}px), calc(-50% + ${totalY.toFixed(2)}px), 0) rotate(${totalRot.toFixed(2)}deg)`;
          }

          // Decay last pointer position for accurate velocity next frame
          pointer.px = pointer.x;
          pointer.py = pointer.y;
        };

        gsap.ticker.add(tick);

        return () => {
          gsap.ticker.remove(tick);
          window.removeEventListener("pointermove", handlePointerMove);
          document.removeEventListener("pointerleave", handlePointerLeave);
          window.removeEventListener("blur", handlePointerLeave);
          activeRipples.forEach((r) => gsap.killTweensOf(r));
          activeRipples.length = 0;
          rippleLayer.innerHTML = "";
        };
      }
    );

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Expanding water ripples spawned beneath displaced leaves */}
      <div ref={rippleLayerRef} className="absolute inset-0 overflow-hidden" />

      {/* Individual SVG leaves and blossoms */}
      {BOTANICAL_ITEMS.map((item, idx) => (
        <div
          key={item.id}
          ref={(el) => {
            leafRefs.current[idx] = el;
          }}
          className={`absolute will-change-transform drop-shadow-[0_6px_12px_rgba(2,14,28,0.45)] ${
            item.mobile ? "block" : "hidden md:block"
          }`}
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
            width: `${item.size}px`,
            opacity: item.opacity,
            transform: `translate3d(-50%, -50%, 0) rotate(${item.rotation}deg)`,
          }}
        >
          {renderBotanical(item.kind)}
        </div>
      ))}
    </div>
  );
}
