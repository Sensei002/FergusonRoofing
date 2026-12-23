"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SmoothScroll } from "@/components/smooth-scroll";
import { MotionEffects, MotionControl } from "@/components/motion-effects";
import { SiteHeader } from "@/components/site-header";
import { MobileContactBar } from "@/components/mobile-contact-bar";

export function SiteChrome({ children, footer, phone }: { children: ReactNode; footer: ReactNode; phone: string }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  if (isAdmin) return <>{children}</>;
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SmoothScroll />
      <MotionEffects />
      <SiteHeader phone={phone} />
      <main id="main-content">{children}</main>
      {footer}
      <MobileContactBar phone={phone} />
      <MotionControl />
    </>
  );
}
