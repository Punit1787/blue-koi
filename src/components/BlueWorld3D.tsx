"use client";

import { useEffect, useRef, useState } from "react";
import { initBlueWorld, type BlueWorldController } from "@/lib/blueWorld";

export type CurrentSpeed = "Still" | "Steady" | "Swift";

const SPEED_MAP: Record<CurrentSpeed, number> = {
  Still: 0.35,
  Steady: 1.0,
  Swift: 2.1,
};

interface BlueWorld3DProps {
  current: CurrentSpeed;
  onCurrentChange: (next: CurrentSpeed) => void;
}

export function BlueWorld3D({ current, onCurrentChange }: BlueWorld3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const controllerRef = useRef<BlueWorldController | null>(null);
  const [reduced, setReduced] = useState(false);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let ctrl: BlueWorldController | null = null;
    try {
      ctrl = initBlueWorld({ canvas, reducedMotion: reduced });
      controllerRef.current = ctrl;
      ctrl.setCurrentSpeed(SPEED_MAP[current]);
    } catch {
      setWebglError(true);
      return;
    }

    const onScroll = () => {
      const vh = Math.max(window.innerHeight, 1);
      ctrl?.setScrollProgress(Math.min(1.15, Math.max(0, window.scrollY / (vh * 0.92))));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      ctrl?.dispose();
      controllerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  useEffect(() => {
    controllerRef.current?.setCurrentSpeed(SPEED_MAP[current]);
  }, [current]);

  return (
    <>
      <div className="world3d-layer" aria-hidden="true">
        {webglError ? (
          <div className="world3d-fallback" />
        ) : (
          <canvas ref={canvasRef} className="world3d-canvas" />
        )}
      </div>

      <div className="world3d-hud">
        {!reduced && !webglError ? (
          <div className="hud-panel" role="group" aria-label="3D pond current controls">
            <span className="hud-label">Current</span>
            {(Object.keys(SPEED_MAP) as CurrentSpeed[]).map((mode) => (
              <button
                key={mode}
                type="button"
                className="hud-btn"
                aria-pressed={current === mode}
                onClick={() => onCurrentChange(mode)}
              >
                {mode}
              </button>
            ))}
            <span className="hud-sep" aria-hidden="true" />
            <button
              type="button"
              className="hud-btn hud-btn-accent"
              onClick={() =>
                controllerRef.current?.triggerRipple(
                  0.32 + Math.random() * 0.36,
                  0.32 + Math.random() * 0.36
                )
              }
            >
              Ripple
            </button>
          </div>
        ) : webglError ? (
          <div className="hud-panel">
            <span className="hud-label">WebGL unavailable — static blue backdrop</span>
          </div>
        ) : (
          <div className="hud-panel">
            <span className="hud-label">Reduced motion — 3D scene held still</span>
          </div>
        )}
      </div>
    </>
  );
}
