"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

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

export function SiteHeader({ phone = "(603) 399-4470" }: { phone?: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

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
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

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
            <Link key={item.href} href={item.href} className={pathname === item.href ? "active" : ""}>{item.label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <a className="header-phone" href={"tel:" + phone.replace(/[^+0-9]/g, "")}><span>Call our team</span><strong>{phone}</strong></a>
          <Link href="/contact#estimate" className="button button-copper header-cta">Request an estimate <span>↗</span></Link>
        </div>
        <button className={"menu-toggle" + (open ? " is-open" : "")} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>

      <div className={"mobile-nav" + (open ? " is-open" : "")} aria-hidden={!open} inert={!open}>
        <div className="mobile-nav-inner">
          <p className="eyebrow">FERGUSON ROOFING · NEW HAMPSHIRE</p>
          {links.map((item, index) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              <span>0{index + 1}</span>{item.label}<b>↗</b>
            </Link>
          ))}
          <a className="button button-copper mobile-estimate" href="/contact#estimate" onClick={() => setOpen(false)}>Request a free estimate</a>
          <a className="mobile-call" href={"tel:" + phone.replace(/[^+0-9]/g, "")}>{phone}</a>
        </div>
      </div>
    </header>
  );
}
