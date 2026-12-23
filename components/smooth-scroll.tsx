"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({
      autoRaf: false,
      smoothWheel: true,
      lerp: 0.085,
      anchors: true,
      syncTouch: true,
      touchMultiplier: 1.08,
      wheelMultiplier: 0.95
    });

    lenis.on("scroll", ScrollTrigger.update);
    const update = (time: number) => lenis.raf(time * 1000);
    const navigationHandler = (event: Event) => {
      const custom = event as CustomEvent<{ open: boolean }>;
      if (custom.detail?.open) lenis.stop();
      else lenis.start();
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    window.addEventListener("fr-navigation-toggle", navigationHandler);

    return () => {
      window.removeEventListener("fr-navigation-toggle", navigationHandler);
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  return null;
}
