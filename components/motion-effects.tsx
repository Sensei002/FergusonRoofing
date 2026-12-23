"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, MorphSVGPlugin } from "gsap/all";

export function MotionEffects() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, MorphSVGPlugin);
    const scope = root.current;
    if (!scope) return;

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 34 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true }
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-image-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { clipPath: "inset(12% 8% 12% 8% round 3px)", scale: 1.06 },
          {
            clipPath: "inset(0% 0% 0% 0% round 3px)",
            scale: 1,
            duration: 1.25,
            ease: "power3.inOut",
            scrollTrigger: { trigger: element, start: "top 86%", once: true }
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
        gsap.fromTo(element, { yPercent: -5 }, {
          yPercent: 5,
          ease: "none",
          scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: 1 }
        });
      });

      const morph = scope.querySelector<SVGPathElement>("[data-roof-morph]");
      if (morph) {
        gsap.to(morph, {
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          morphSVG: { shape: "#roof-morph-target", type: "rotational" }
        });
      }

      const line = scope.querySelector<SVGPathElement>("[data-draw-line]");
      if (line) {
        const length = line.getTotalLength();
        gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(line, {
          strokeDashoffset: 0,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: line, start: "top 90%", once: true }
        });
      }
    }, scope);

    const motionHandler = (event: Event) => {
      const custom = event as CustomEvent<{ paused: boolean }>;
      if (custom.detail?.paused) gsap.globalTimeline.pause();
      else gsap.globalTimeline.resume();
    };

    window.addEventListener("fr-motion-toggle", motionHandler);
    return () => {
      window.removeEventListener("fr-motion-toggle", motionHandler);
      context.revert();
    };
  }, []);

  return (
    <div ref={root} className="motion-layer" aria-hidden="true">
      <svg className="svg-definitions" xmlns="http://www.w3.org/2000/svg">
        <path id="roof-morph-target" d="M4 48 L50 8 L96 48 L88 48 L50 16 L12 48 Z" />
      </svg>
    </div>
  );
}

export function MotionControl() {
  const [paused, setPaused] = React.useState(false);
  return (
    <button
      className="motion-control"
      type="button"
      aria-pressed={paused}
      onClick={() => {
        const next = !paused;
        setPaused(next);
        window.dispatchEvent(new CustomEvent("fr-motion-toggle", { detail: { paused: next } }));
      }}
    >
      {paused ? "Resume motion" : "Pause motion"}
    </button>
  );
}
