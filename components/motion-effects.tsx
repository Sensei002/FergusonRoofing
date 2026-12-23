"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, MorphSVGPlugin } from "gsap/all";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, MorphSVGPlugin, SplitText);

export function MotionEffects() {
  const root = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!root.current) return;

    const splits: Array<{ revert: () => void }> = [];
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-text-reveal]").forEach((element) => {
        const isHero = Boolean(element.closest(".hero"));
        const split = SplitText.create(element, {
          type: "words",
          mask: "words",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.words, {
              yPercent: 118,
              rotateX: -28,
              transformOrigin: "50% 100%",
              autoAlpha: 0,
              duration: isHero ? 1.12 : 0.92,
              stagger: { each: isHero ? 0.045 : 0.035, from: "start" },
              ease: "power4.out",
              scrollTrigger: {
                trigger: element,
                start: isHero ? "top 92%" : "top 86%",
                once: true
              }
            });
          }
        });
        splits.push(split);
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        if (element.hasAttribute("data-text-reveal")) return;
        gsap.fromTo(element, { autoAlpha: 0, y: 34 }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.88,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true }
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-horizontal-reveal]").forEach((element, index) => {
        const direction = index % 2 === 0 ? -1 : 1;
        gsap.fromTo(element, {
          autoAlpha: 0,
          x: direction * 76,
          rotateY: direction * 5,
          scale: 0.96,
          clipPath: direction < 0 ? "inset(0 0 0 14%)" : "inset(0 14% 0 0)"
        }, {
          autoAlpha: 1,
          x: 0,
          rotateY: 0,
          scale: 1,
          clipPath: "inset(0 0 0 0)",
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true }
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-image-reveal]").forEach((element) => {
        gsap.fromTo(element, {
          clipPath: "inset(12% 8% 12% 8% round 3px)",
          scale: 1.06
        }, {
          clipPath: "inset(0% 0% 0% 0% round 3px)",
          scale: 1,
          duration: 1.25,
          ease: "power3.inOut",
          scrollTrigger: { trigger: element, start: "top 86%", once: true }
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
        gsap.fromTo(element, { yPercent: -5 }, {
          yPercent: 5,
          ease: "none",
          scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: 0.85 }
        });
      });

      gsap.utils.toArray<SVGPathElement>("[data-draw-line]").forEach((line) => {
        const length = line.getTotalLength();
        gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(line, {
          strokeDashoffset: 0,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: line, start: "top 90%", once: true }
        });
      });

      const morph = document.querySelector<SVGPathElement>("[data-roof-morph]");
      if (morph) {
        gsap.to(morph, {
          duration: 4.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          morphSVG: { shape: "#roof-morph-target", type: "rotational" }
        });
      }

      const heroSequence = gsap.utils.toArray<HTMLElement>(
        ".hero-eyebrow, .hero-description, .hero-actions, .hero-footnote"
      );
      if (heroSequence.length) {
        gsap.from(heroSequence, {
          autoAlpha: 0,
          y: 22,
          duration: 0.78,
          stagger: 0.12,
          delay: 0.2,
          ease: "power3.out"
        });
      }

      const lineMorph = document.querySelector<SVGPathElement>("[data-heritage-line]");
      if (lineMorph) {
        gsap.fromTo(lineMorph, { scaleX: 0, transformOrigin: "left center" }, {
          scaleX: 1,
          duration: 1.1,
          ease: "power3.inOut",
          scrollTrigger: { trigger: lineMorph, start: "top 90%", once: true }
        });
      }
    }, document.body);

    const media = gsap.matchMedia();
    media.add("(min-width: 861px)", () => {
      const triggers: ScrollTrigger[] = [];
      gsap.utils.toArray<HTMLElement>("[data-horizontal-section]").forEach((section) => {
        const track = section.querySelector<HTMLElement>("[data-horizontal-track]");
        const wrap = section.querySelector<HTMLElement>(".wrap");
        if (!track || !wrap) return;

        const distance = () => Math.max(0, track.scrollWidth - wrap.clientWidth);
        if (distance() < 40) return;

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => "+=" + distance(),
            pin: section,
            pinSpacing: true,
            pinReparent: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true
          }
        });
        if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
      });
      return () => triggers.forEach((trigger) => trigger.kill());
    });

    const refresh = () => requestAnimationFrame(() => ScrollTrigger.refresh());
    refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    const motionHandler = (event: Event) => {
      const custom = event as CustomEvent<{ paused: boolean }>;
      if (custom.detail?.paused) gsap.globalTimeline.pause();
      else gsap.globalTimeline.resume();
    };
    window.addEventListener("fr-motion-toggle", motionHandler);

    return () => {
      window.removeEventListener("fr-motion-toggle", motionHandler);
      window.removeEventListener("load", refresh);
      media.revert();
      splits.forEach((split) => split.revert());
      context.revert();
    };
  }, [pathname]);

  return (
    <div ref={root} className="motion-layer" aria-hidden="true">
      <svg className="svg-definitions" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 70">
        <path id="roof-morph-target" d="M2 50 Q22 7 50 16 Q78 7 98 50 L88 50 Q72 23 50 28 Q28 23 12 50 Z" />
      </svg>
    </div>
  );
}

export function MotionControl() {
  const [paused, setPaused] = useState(false);
  return (
    <button className="motion-control" type="button" aria-pressed={paused}
      onClick={() => {
        const next = !paused;
        setPaused(next);
        window.dispatchEvent(new CustomEvent("fr-motion-toggle", { detail: { paused: next } }));
      }}>
      {paused ? "Resume motion" : "Pause motion"}
    </button>
  );
}
