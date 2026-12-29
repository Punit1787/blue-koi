import { PROJECTS } from "@/config/site";

const PALETTE = [
  { name: "Deep Abyss", hex: "#061529" },
  { name: "Cobalt", hex: "#0E4DA4" },
  { name: "Sapphire", hex: "#1F78D1" },
  { name: "Cerulean", hex: "#4DA8FF" },
  { name: "Ice Rim", hex: "#BBE2FF" },
];

const SCENE_STATS = [
  { label: "3D Blue Koi", value: "3", detail: "24-ring lofted spines with real-time wave bend" },
  { label: "Falling Leaves", value: "58", detail: "Tumbling maple silhouettes with pendulum sway" },
  { label: "Floating Leaves", value: "18", detail: "Wave-synced surface drift across the pond" },
  { label: "Water Mesh", value: "92×92", detail: "Custom GLSL shader supporting 6 live ripples" },
];

export function SceneBreakdown() {
  return (
    <section id="breakdown" className="breakdown-chapter" aria-labelledby="breakdown-heading">
      <div className="section-shell">
        <div className="section-meta-row">
          <span className="section-index">03</span>
          <span className="section-eyebrow">Scene Breakdown</span>
        </div>

        <h2 id="breakdown-heading" className="section-heading">
          How the pond holds together.
        </h2>

        <div className="breakdown-grid">
          <article className="breakdown-card">
            <span className="card-kicker">01 · Leaf Specimen</span>
            <div className="leaf-specimen" aria-hidden="true">
              <svg viewBox="0 0 120 120" className="leaf-svg">
                <path
                  d="M60 10 C64 26 70 36 78 30 C76 44 82 52 96 42 C88 58 92 66 108 64 C92 74 86 80 94 92 C78 86 70 86 64 98 L61 112 L59 112 L56 98 C50 86 42 86 26 92 C34 80 28 74 12 64 C28 66 32 58 24 42 C38 52 44 44 42 30 C50 36 56 26 60 10 Z"
                  fill="#2C82E5"
                  fillOpacity="0.88"
                  stroke="#BBE2FF"
                  strokeWidth="1.2"
                />
                <path
                  d="M60 22 L60 98 M60 54 L36 46 M60 54 L84 46 M60 72 L28 66 M60 72 L92 66"
                  stroke="#CBEAFF"
                  strokeOpacity="0.65"
                  strokeWidth="1"
                  fill="none"
                />
              </svg>
            </div>
            <p className="card-copy">
              Five-lobed maple geometry instanced with height fade-in, wind drift, and gentle
              framing branches at the upper edge — no heavy canopy blocking the water.
            </p>
          </article>

          <article className="breakdown-card">
            <span className="card-kicker">02 · Koi & Water Palette</span>
            <ul className="swatch-list">
              {PALETTE.map((swatch) => (
                <li key={swatch.hex} className="swatch-row">
                  <span
                    className="swatch-chip"
                    style={{ backgroundColor: swatch.hex }}
                    aria-hidden="true"
                  />
                  <span className="swatch-name">{swatch.name}</span>
                  <span className="swatch-hex">{swatch.hex}</span>
                </li>
              ))}
            </ul>
            <p className="card-copy">
              Single-family blue temperature from deep pond bed up to sunlit surface caustics and
              pale ice highlights along the koi dorsal ridge.
            </p>
          </article>

          <article className="breakdown-card">
            <span className="card-kicker">03 · Live Geometry</span>
            <dl className="stat-list">
              {SCENE_STATS.map((stat) => (
                <div key={stat.label} className="stat-row">
                  <dt className="stat-label">{stat.label}</dt>
                  <dd className="stat-value">{stat.value}</dd>
                  <dd className="stat-detail">{stat.detail}</dd>
                </div>
              ))}
            </dl>
          </article>
        </div>

        <div className="work-strip">
          <div className="work-strip-head">
            <span className="section-eyebrow">Selected Work Slots</span>
            <span className="work-strip-note">Editable in src/config/site.ts</span>
          </div>

          <div className="work-list">
            {PROJECTS.map((project) => (
              <article
                key={project.slot}
                className={`work-row${project.live ? " is-live" : ""}`}
              >
                <span className="work-slot">{project.slot}</span>
                <div className="work-main">
                  <h3 className="work-title">{project.title}</h3>
                  <p className="work-summary">{project.summary}</p>
                </div>
                <span className="work-kind">{project.kind}</span>
                <span className="work-year">{project.year}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
