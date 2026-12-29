import { KoiMark } from "./KoiMark";
import { SITE_CONFIG } from "@/config/site";

export function LettraFooter() {
  const hasEmail = SITE_CONFIG.email.trim().length > 0;
  const hasWhatsapp = SITE_CONFIG.whatsappNumber.trim().length > 0;
  const hasLocation = SITE_CONFIG.location.trim().length > 0;

  return (
    <footer id="contact" className="lettra-footer">
      <div className="section-shell">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <div className="footer-brand">
              <KoiMark className="lettra-mark" />
              <span className="lettra-wordmark">{SITE_CONFIG.name}</span>
            </div>
            <p className="footer-tagline">{SITE_CONFIG.tagline}</p>
          </div>

          <div className="footer-col">
            <span className="footer-label">Contact</span>
            {hasEmail ? (
              <a href={`mailto:${SITE_CONFIG.email}`} className="footer-link">
                {SITE_CONFIG.email}
              </a>
            ) : (
              <span className="footer-muted">Set email in src/config/site.ts</span>
            )}
            {hasWhatsapp ? (
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber.replace(/\D/g, "")}`}
                className="footer-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            ) : null}
            {hasLocation ? <span className="footer-muted">{SITE_CONFIG.location}</span> : null}
          </div>

          <div className="footer-col">
            <span className="footer-label">Sections</span>
            <a href="#top" className="footer-link">
              Canopy
            </a>
            <a href="#leaves" className="footer-link">
              Leaves &amp; Koi
            </a>
            <a href="#sheet" className="footer-link">
              Pond Sheet
            </a>
            <a href="#breakdown" className="footer-link">
              Breakdown
            </a>
            <a href="#terminal" className="footer-link">
              Terminal
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{SITE_CONFIG.name}</span>
          <span>Three.js WebGL · Custom GLSL Water</span>
        </div>
      </div>
    </footer>
  );
}
