"use client";
import { useEffect, useRef, useState } from "react";

const CURRENTS = { Still: 0.25, Steady: 1, Strong: 2.6 };
type Current = keyof typeof CURRENTS;

export function Pond() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [current, setCurrent] = useState<Current>("Steady");
  const [reduced, setReduced] = useState(true);
  const speed = useRef(1);
  speed.current = CURRENTS[current];

  useEffect(() => {
    const q = matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(q.matches);
    set();
    q.addEventListener("change", set);
    return () => q.removeEventListener("change", set);
  }, []);

  useEffect(() => {
    const c = ref.current!;
    const g = c.getContext("2d");
    if (!g) return;
    let w = 0, h = 0, t = 0, drift = 0, raf = 0, visible = true;
    let target: { x: number; y: number } | null = null;
    const head = { x: 0, y: 0 };

    const draw = () => {
      g.clearRect(0, 0, w, h);
      g.strokeStyle = "rgba(233,239,255,.2)";
      g.lineWidth = 1;
      for (let y = 24; y < h; y += 34) {
        g.beginPath();
        for (let x = 0; x <= w + 12; x += 12) {
          const d = Math.hypot(x - head.x, y - head.y);
          const push = Math.sign(y - head.y) * 34 * Math.exp(-(d * d) / 9000);
          g.lineTo(x, y + Math.sin((x + drift) / 90 + y) * 5 + push);
        }
        g.stroke();
      }
      const size = Math.min(1.25, Math.max(0.7, w / 800));
      g.fillStyle = "#ff6a3d";
      for (let i = 26; i >= 0; i--) {
        const x = head.x - i * 5 * size;
        const y = head.y + Math.sin(t * 4 - i * 0.28) * i * 0.7 * size;
        const r = (i < 6 ? 11 + i * 1.4 : 19 - (i - 6) * 0.85) * size;
        g.beginPath();
        g.arc(x, y, Math.max(4.5, r), 0, Math.PI * 2);
        g.fill();
        if (i === 26) {
          g.beginPath();
          g.moveTo(x, y);
          g.quadraticCurveTo(x - 20 * size, y - 8, x - 32 * size, y - 24 * size);
          g.quadraticCurveTo(x - 22 * size, y, x - 32 * size, y + 24 * size);
          g.quadraticCurveTo(x - 20 * size, y + 8, x, y);
          g.fill();
        }
      }
    };

    const rest = () => ({ x: w * 0.74, y: h * (w < 700 ? 0.8 : 0.42) });
    const size = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      Object.assign(head, rest());
      draw();
    };
    const tick = () => {
      const s = speed.current;
      t += 0.008 + s * 0.008;
      drift += s * 1.6;
      const goal = target ?? rest();
      head.x += (goal.x - head.x) * 0.018;
      head.y += (goal.y - head.y) * 0.018;
      draw();
      raf = requestAnimationFrame(tick);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (!reduced && visible) raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      const b = c.getBoundingClientRect();
      target = { x: e.clientX - b.left, y: e.clientY - b.top };
    };
    const leave = () => { target = null; };

    const ro = new ResizeObserver(size);
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
    io.observe(c);
    const host = c.parentElement!;
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    size(); run();
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [reduced]);

  return (
    <>
      <canvas ref={ref} aria-hidden="true" />
      {!reduced && (
        <fieldset className="current">
          <legend>Current</legend>
          {(Object.keys(CURRENTS) as Current[]).map((k) => (
            <button key={k} type="button" aria-pressed={current === k} onClick={() => setCurrent(k)}>{k}</button>
          ))}
        </fieldset>
      )}
    </>
  );
}
