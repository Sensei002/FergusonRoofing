"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, MorphSVGPlugin } from "gsap/all";

gsap.registerPlugin(MorphSVGPlugin);

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Our story" },
  { href: "/services/residential-roofing", label: "Residential" },
  { href: "/services/commercial-roofing", label: "Commercial" },
  { href: "/materials/standing-seam-metal", label: "Roofing systems" },
  { href: "/projects", label: "Projects" },
  { href: "/testimonials", label: "Reviews" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" }
];

const hamburgerPath = "M3 6 H21 M3 12 H21 M3 18 H21";
const closePath = "M5 5 L19 19 M5 19 L19 5";

export function SiteHeader({ phone = "(603) 399-4470" }: { phone?: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuPathRef = useRef<SVGPathElement>(null);
  const hasOpenedRef = useRef(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 28);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) {
      window.dispatchEvent(new CustomEvent("fr-navigation-toggle", { detail: { open: false } }));
      return;
    }

    const previousBodyOverflow = document.body.style.overflow;
    const previousDocumentOverflow = document.documentElement.style.overflow;
    const previousBodyPadding = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    if (scrollbarWidth > 0) document.body.style.paddingRight = String(scrollbarWidth) + "px";
    window.dispatchEvent(new CustomEvent("fr-navigation-toggle", { detail: { open: true } }));

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    requestAnimationFrame(() => {
      panelRef.current?.querySelector<HTMLElement>("[data-menu-item]")?.focus({ preventScroll: true });
    });

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousDocumentOverflow;
      document.body.style.paddingRight = previousBodyPadding;
      window.dispatchEvent(new CustomEvent("fr-navigation-toggle", { detail: { open: false } }));
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const path = menuPathRef.current;
    if (!path) return;
    gsap.to(path, {
      duration: 0.38,
      ease: "power3.inOut",
      morphSVG: open ? closePath : hamburgerPath,
      overwrite: true
    });
  }, [open]);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const items = panel.querySelectorAll<HTMLElement>("[data-menu-item]");
    const meta = panel.querySelector<HTMLElement>(".mobile-nav-meta");
    const actions = panel.querySelector<HTMLElement>(".mobile-nav-actions");

    if (open) {
      hasOpenedRef.current = true;
      gsap.set(panel, { visibility: "visible", pointerEvents: "auto" });
      const timeline = gsap.timeline();
      timeline.fromTo(
        panel,
        { autoAlpha: 0, clipPath: "inset(0 0 100% 0)" },
        { autoAlpha: 1, clipPath: "inset(0 0 0% 0)", duration: 0.72, ease: "power4.inOut" }
      );
      if (meta) {
        timeline.fromTo(meta, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.48, ease: "power3.out" }, "-=0.24");
      }
      timeline.fromTo(
        items,
        { autoAlpha: 0, y: 24, rotateX: -10, transformOrigin: "50% 100%" },
        { autoAlpha: 1, y: 0, rotateX: 0, duration: 0.58, stagger: 0.045, ease: "power3.out" },
        "-=0.24"
      );
      if (actions) {
        timeline.fromTo(actions, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" }, "-=0.28");
      }
      return () => { timeline.kill(); };
    }

    if (!hasOpenedRef.current) {
      gsap.set(panel, { visibility: "hidden", pointerEvents: "none", autoAlpha: 0, clipPath: "inset(0 0 100% 0)" });
      return;
    }

    const closeTimeline = gsap.timeline({
      onComplete: () => {
        gsap.set(panel, { visibility: "hidden", pointerEvents: "none" });
        toggleRef.current?.focus({ preventScroll: true });
      }
    });
    closeTimeline.to(items, {
      autoAlpha: 0,
      y: -9,
      duration: 0.22,
      stagger: { each: 0.014, from: "end" },
      ease: "power2.in"
    });
    closeTimeline.to(panel, {
      autoAlpha: 0,
      clipPath: "inset(0 0 100% 0)",
      duration: 0.42,
      ease: "power3.inOut"
    }, "-=0.04");
    return () => { closeTimeline.kill(); };
  }, [open]);

  const tel = "tel:" + phone.replace(/[^+0-9]/g, "");

  return (
    <header className={"site-header" + (scrolled ? " is-scrolled" : "")}>
      <div className="header-inner wrap">
        <Link href="/" className="brand" aria-label="Ferguson Roofing home">
          <span className="brand-mark">
            <svg viewBox="0 0 52 42" aria-hidden="true">
              <path d="M3 22 26 4l23 18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" />
              <path d="M10 20v18h32V20M20 38V25h12v13" fill="none" stroke="currentColor" strokeWidth="2.5" />
            </svg>
          </span>
          <span className="brand-copy"><strong>FERGUSON</strong><small>ROOFING · EST. 1969</small></span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={pathname === item.href ? "active" : ""}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <a className="header-phone" href={tel}><span>Call our team</span><strong>{phone}</strong></a>
          <Link href="/contact#estimate" className="button button-copper header-cta">
            Request an estimate <span>↗</span>
          </Link>
        </div>

        <button
          ref={toggleRef}
          className={"menu-toggle" + (open ? " is-open" : "")}
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path ref={menuPathRef} d={hamburgerPath} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div
        ref={panelRef}
        id="mobile-navigation"
        className={"mobile-nav" + (open ? " is-open" : "")}
        role="dialog"
        aria-modal={open}
        aria-label="Site navigation"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="mobile-nav-inner">
          <p className="eyebrow mobile-nav-meta">FERGUSON ROOFING <span>·</span> NEW HAMPSHIRE</p>
          <nav className="mobile-nav-links" aria-label="Mobile navigation">
            {links.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                data-menu-item
                className={pathname === item.href ? "active" : ""}
                aria-current={pathname === item.href ? "page" : undefined}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
              >
                <span className="mobile-nav-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <span className="mobile-nav-label">{item.label}</span>
                <span className="mobile-nav-arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </nav>
          <div className="mobile-nav-actions" data-menu-item>
            <Link href="/contact#estimate" className="button button-copper mobile-estimate" onClick={() => setOpen(false)}>
              Request a free estimate <span>↗</span>
            </Link>
            <a className="mobile-call" href={tel}><span>Call our team</span><strong>{phone}</strong></a>
          </div>
        </div>
      </div>
    </header>
  );
}
