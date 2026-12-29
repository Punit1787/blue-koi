"use client";

import { useMemo, useState } from "react";

const DEFAULT_NOTE = `A quiet pond needs no spectacle. Three blue koi move beneath a thin sheet of water, bending their spines against the current while sapphire maple leaves drift through the light and settle on the surface.

Click anywhere in the pond to send a ripple across the water. Edit this sheet to test typography, rhythm, and spacing directly over the live scene.`;

export function LostPageSheet() {
  const [text, setText] = useState(DEFAULT_NOTE);
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);
  const [lineHeight, setLineHeight] = useState(1.65);
  const [letterSpacing, setLetterSpacing] = useState(0);

  const wordCount = useMemo(() => {
    const trimmed = text.trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }, [text]);

  const handleReset = () => {
    setText(DEFAULT_NOTE);
    setBold(false);
    setItalic(false);
    setLineHeight(1.65);
    setLetterSpacing(0);
  };

  return (
    <section id="sheet" className="sheet-chapter" aria-labelledby="sheet-heading">
      <div className="section-shell">
        <div className="section-meta-row">
          <span className="section-index">02</span>
          <span className="section-eyebrow">Floating Pond Sheet</span>
        </div>

        <div className="sheet-grid">
          <div className="sheet-intro">
            <h2 id="sheet-heading" className="section-heading">
              Type suspended over moving water.
            </h2>
            <p className="section-copy">
              An editable scratchpad laid across the rippling pond surface. Tune weight, posture,
              leading, and tracking in real time without leaving the scene.
            </p>

            <div className="sheet-controls" role="group" aria-label="Sheet typography controls">
              <div className="sheet-toggles">
                <button
                  type="button"
                  className="ctrl-btn"
                  aria-pressed={bold}
                  onClick={() => setBold((v) => !v)}
                >
                  Bold
                </button>
                <button
                  type="button"
                  className="ctrl-btn"
                  aria-pressed={italic}
                  onClick={() => setItalic((v) => !v)}
                >
                  Italic
                </button>
                <button type="button" className="ctrl-btn" onClick={handleReset}>
                  Reset
                </button>
              </div>

              <label className="ctrl-slider">
                <span>
                  Line height <strong>{lineHeight.toFixed(2)}</strong>
                </span>
                <input
                  type="range"
                  min={1.2}
                  max={2.2}
                  step={0.05}
                  value={lineHeight}
                  onChange={(e) => setLineHeight(parseFloat(e.target.value))}
                />
              </label>

              <label className="ctrl-slider">
                <span>
                  Letter spacing <strong>{letterSpacing.toFixed(2)}em</strong>
                </span>
                <input
                  type="range"
                  min={-0.04}
                  max={0.14}
                  step={0.01}
                  value={letterSpacing}
                  onChange={(e) => setLetterSpacing(parseFloat(e.target.value))}
                />
              </label>
            </div>
          </div>

          <div className="sheet-paper">
            <div className="sheet-paper-bar">
              <span>pond-note.txt</span>
              <span>{wordCount} words</span>
            </div>
            <textarea
              aria-label="Editable pond note"
              className="sheet-textarea"
              value={text}
              onChange={(e) => setText(e.target.value)}
              spellCheck={false}
              style={{
                fontWeight: bold ? 600 : 400,
                fontStyle: italic ? "italic" : "normal",
                lineHeight,
                letterSpacing: `${letterSpacing}em`,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
