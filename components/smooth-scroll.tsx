"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({
      autoRaf: false,
      autoResize: true,
      autoToggle: false,
      smoothWheel: true,
      lerp: 0.085,
      anchors: true,
      syncTouch: true,
      touchMultiplier: 1.08,
      wheelMultiplier: 0.95,
      // Keep the designed motion consistent even when the OS requests reduced motion.
      respectReducedMotion: false,
      // Stop ongoing inertia before Next.js swaps route content.
      stopInertiaOnNavigate: true
    });

    lenisRef.current = lenis;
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
      lenisRef.current = null;
    };
  }, []);

  // Next.js changes the native scroll position during client-side navigation.
  // Resync Lenis after the new route has committed so stale inertia cannot affect
  // the incoming page or leave the instance out of step with window.scrollY.
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    lenis.start();
    lenis.reset();
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
