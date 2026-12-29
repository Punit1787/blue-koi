"use client";

import { useState } from "react";
import { BlueWorld3D, type CurrentSpeed } from "./BlueWorld3D";
import { LettraHeader } from "./LettraHeader";
import { LostPageSheet } from "./LostPageSheet";
import { SceneBreakdown } from "./SceneBreakdown";
import { StudioTerminal } from "./StudioTerminal";
import { LettraFooter } from "./LettraFooter";
import { SITE_CONFIG } from "@/config/site";

export function BlueKoiExperience() {
  const [current, setCurrent] = useState<CurrentSpeed>("Steady");

  return (
    <div id="top" className="bluekoi-root">
      <BlueWorld3D current={current} onCurrentChange={setCurrent} />
      <LettraHeader />

      <main className="bluekoi-main">
        <section className="stage-page hero-stage" aria-labelledby="hero-heading">
          <div className="hero-inner">
            <p className="hero-eyebrow">3D Pond · Falling Maple Leaves · GLSL Water</p>
            <h1 id="hero-heading" className="hero-title">
              {SITE_CONFIG.name}
            </h1>
            <p className="hero-lead">{SITE_CONFIG.tagline}</p>
            <div className="hero-actions">
              <a href="#leaves" className="action-btn action-btn-primary">
                Descend to the pond
              </a>
              <a href="#sheet" className="action-btn">
                Open pond sheet
              </a>
            </div>
          </div>
        </section>

        <section id="leaves" className="stage-page pond-stage" aria-labelledby="leaves-heading">
          <div className="pond-inner">
            <span className="section-index">01</span>
            <h2 id="leaves-heading" className="pond-heading">
              Beneath the drifting leaves, three blue koi follow the current.
            </h2>
            <p className="pond-copy">
              Click anywhere on the water to cast concentric ripples across the 92×92 GLSL surface,
              or switch the current between Still, Steady, and Swift in the control bar below.
            </p>
          </div>
        </section>

        <LostPageSheet />
        <SceneBreakdown />
        <StudioTerminal />
      </main>

      <LettraFooter />
    </div>
  );
}
