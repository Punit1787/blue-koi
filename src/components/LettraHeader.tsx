"use client";

import { useEffect, useState } from "react";
import { KoiMark } from "./KoiMark";
import { SITE_CONFIG } from "@/config/site";

const NAV_LINKS = [
  { href: "#leaves", label: "Leaves" },
  { href: "#sheet", label: "Sheet" },
  { href: "#breakdown", label: "Breakdown" },
  { href: "#terminal", label: "Terminal" },
  { href: "#contact", label: "Contact" },
];

export function LettraHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`lettra-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="lettra-header-inner">
        <a href="#top" className="lettra-brand" aria-label={`${SITE_CONFIG.name} home`}>
          <KoiMark className="lettra-mark" />
          <span className="lettra-wordmark">{SITE_CONFIG.name}</span>
        </a>
        <nav aria-label="Primary navigation" className="lettra-nav">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="lettra-nav-link">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
