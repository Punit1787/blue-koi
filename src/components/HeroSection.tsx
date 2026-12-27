"use client";

import { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { FloatingBotanicals } from "./FloatingBotanicals";

const WHATSAPP_URL = "https://wa.me/";

const NAV_ITEMS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const SECTION_DOTS = [
  { id: "hero", label: "Hero", href: "#hero", active: true },
  { id: "work", label: "Work", href: "#work", active: false },
  { id: "services", label: "Services", href: "#services", active: false },
  { id: "contact", label: "Contact", href: "#contact", active: false },
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const turbulenceRef = useRef<SVGFETurbulenceElement>(null);
  const displacementRef = useRef<SVGFEDisplacementMapElement>(null);

  const rawId = useId();
  const filterId = `water-distort-${rawId.replace(/:/g, "")}`;

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");

    const applyPreference = () => {
      const reduced = query.matches;
      setPrefersReducedMotion(reduced);

      const video = videoRef.current;
      if (video) {
        if (reduced) {
          video.pause();
        } else {
          video.play().catch(() => {
            // Autoplay blocked by browser policy; /pond.jpg fallback remains visible.
          });
        }
      }
    };

    applyPreference();
    query.addEventListener("change", applyPreference);
    return () => query.removeEventListener("change", applyPreference);
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Calm staggered arrival for hero chrome & content
      const revealEls = hero.querySelectorAll("[data-hero-reveal]");
      gsap.fromTo(
        revealEls,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 1.05,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform",
        }
      );

      // Subtle underwater refraction shimmer on "Swim upstream."
      const turb = turbulenceRef.current;
      const disp = displacementRef.current;
      if (turb && disp) {
        const wave = { fx: 0.011, fy: 0.036, scale: 1.8 };
        const updateFilter = () => {
          turb.setAttribute(
            "baseFrequency",
            `${wave.fx.toFixed(4)} ${wave.fy.toFixed(4)}`
          );
          disp.setAttribute("scale", wave.scale.toFixed(2));
        };
        updateFilter();

        gsap.to(wave, {
          fx: 0.017,
          fy: 0.052,
          scale: 3.1,
          duration: 4.8,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          onUpdate: updateFilter,
        });
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      aria-label="BlueKoi hero"
      className="relative isolate flex h-dvh min-h-[560px] w-full items-center overflow-hidden bg-[#06182c] text-[#eaf9fc]"
    >
      {/* Inline SVG filter for subtle animated water distortion on the headline */}
      <svg
        className="pointer-events-none absolute h-0 w-0"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <filter
            id={filterId}
            x="-8%"
            y="-20%"
            width="116%"
            height="140%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              ref={turbulenceRef}
              type="fractalNoise"
              baseFrequency="0.012 0.038"
              numOctaves={2}
              seed={7}
              result="waterNoise"
            />
            <feDisplacementMap
              ref={displacementRef}
              in="SourceGraphic"
              in2="waterNoise"
              scale={2.0}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Static fallback layer (/pond.jpg) — always rendered beneath video & exclusively shown on reduced motion */}
      <img
        src="/pond.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-[1.06] object-cover object-center select-none"
      />

      {/* Looping muted background video (/pond.mp4) */}
      {!prefersReducedMotion && (
        <video
          ref={videoRef}
          className="hero-pond-video pointer-events-none absolute inset-0 h-full w-full scale-[1.06] object-cover object-center select-none"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/pond.jpg"
          aria-hidden="true"
        >
          <source src="/pond.mp4" type="video/mp4" />
        </video>
      )}

      {/* Soft abyssal scrim + vignette to preserve contrast as koi swim left around 00:04–00:06 */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(62% 58% at 28% 50%, rgba(4, 21, 41, 0.56) 0%, rgba(4, 21, 41, 0.22) 55%, rgba(4, 18, 36, 0) 100%), linear-gradient(180deg, rgba(3, 14, 28, 0.42) 0%, rgba(3, 14, 28, 0.08) 28%, rgba(3, 14, 28, 0.14) 76%, rgba(3, 14, 28, 0.5) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Drifting blue, white, and gold SVG leaves & blossoms with cursor repulsion and ripples */}
      <FloatingBotanicals />

      {/* Centred pill-shaped navigation */}
      <header
        data-hero-reveal
        className="fixed top-[max(1.25rem,env(safe-area-inset-top))] left-1/2 z-30 -translate-x-1/2 sm:top-[max(1.75rem,env(safe-area-inset-top))]"
      >
        <nav
          aria-label="Primary navigation"
          className="glass-pill flex items-center gap-3 rounded-full px-4 py-2 sm:gap-6 sm:px-6 sm:py-2.5"
        >
          <a
            href="#hero"
            className="rounded-full pr-0.5 text-[13px] font-medium tracking-[0.02em] whitespace-nowrap text-[#e9fbfe] transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-[#b8f2f5]/70 focus-visible:outline-none sm:text-sm"
          >
            BlueKoi
          </a>
          <span
            className="h-3.5 w-px bg-[#c4f4fa]/18"
            aria-hidden="true"
          />
          <ul className="flex items-center gap-3 sm:gap-6">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="rounded-full text-[13px] font-normal tracking-[0.01em] whitespace-nowrap text-[#c9ecf2]/80 transition-colors hover:text-[#eafcff] focus-visible:ring-2 focus-visible:ring-[#b8f2f5]/70 focus-visible:outline-none sm:text-sm"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Thin section indicator dots on left edge */}
      <nav
        data-hero-reveal
        aria-label="Section indicators"
        className="absolute top-1/2 left-3.5 z-30 flex -translate-y-1/2 flex-col items-center gap-3 sm:left-6 md:left-8"
      >
        {SECTION_DOTS.map((dot) => (
          <a
            key={dot.id}
            href={dot.href}
            aria-label={dot.label}
            aria-current={dot.active ? "step" : undefined}
            className="group flex h-4 w-4 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-[#b8f2f5]/70 focus-visible:outline-none"
          >
            <span
              className={
                dot.active
                  ? "block h-5 w-[2.5px] rounded-full bg-[#b8f2f5] shadow-[0_0_10px_rgba(184,242,245,0.65)]"
                  : "block h-[4px] w-[4px] rounded-full bg-[#d0f5f9]/35 transition-colors group-hover:bg-[#d0f5f9]/80"
              }
            />
          </a>
        ))}
      </nav>

      {/* Main hero content — left of centre */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] px-11 sm:px-20 md:px-24 lg:px-28">
        <div className="flex -translate-y-3 flex-col items-start gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-7 md:-translate-y-4 md:gap-9">
          <h1
            data-hero-reveal
            className="font-serif text-[clamp(2.85rem,6.6vw,5.75rem)] leading-[1.04] font-light tracking-[-0.018em] text-[#baf3f7]"
            style={{
              filter: prefersReducedMotion ? undefined : `url(#${filterId})`,
              textShadow:
                "0 0 34px rgba(105, 224, 240, 0.28), 0 2px 18px rgba(3, 19, 36, 0.55)",
            }}
          >
            Swim upstream.
          </h1>

          <a
            data-hero-reveal
            href="#work"
            className="glass-button group inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-normal tracking-[0.02em] whitespace-nowrap text-[#e4fbfe] focus-visible:ring-2 focus-visible:ring-[#b8f2f5]/80 focus-visible:outline-none sm:mt-2 sm:px-4.5 sm:py-2.5 sm:text-[13.5px]"
          >
            <span>See our work</span>
            <svg
              viewBox="0 0 16 16"
              fill="none"
              className="h-3.5 w-3.5 text-[#b8f2f5]/85 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              aria-hidden="true"
            >
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>

      {/* Bottom-centre "Chat on WhatsApp" pill */}
      <a
        data-hero-reveal
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="glass-pill glass-pill-interactive fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-2 rounded-full px-4.5 py-2.5 text-[13px] font-normal tracking-[0.015em] whitespace-nowrap text-[#dff8fb] focus-visible:ring-2 focus-visible:ring-[#b8f2f5]/80 focus-visible:outline-none sm:bottom-[max(1.75rem,env(safe-area-inset-bottom))] sm:px-5"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-4 w-4 text-[#9beee8]"
          aria-hidden="true"
        >
          <path
            d="M12 3.25a8.75 8.75 0 0 0-7.59 13.11L3.3 20.7l4.46-1.08A8.75 8.75 0 1 0 12 3.25Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.4 8.9c-.22-.46-.45-.47-.66-.48h-.56c-.2 0-.52.08-.79.38-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.05 3.26 5.06 4.44 2.5.98 3.01.79 3.55.74.54-.05 1.75-.72 2-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.65-1.62-.92-2.2Z"
            fill="currentColor"
            fillOpacity="0.9"
          />
        </svg>
        <span>Chat on WhatsApp</span>
      </a>
    </section>
  );
}
