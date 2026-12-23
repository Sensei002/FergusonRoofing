"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SmoothScroll } from "@/components/smooth-scroll";
import { MotionEffects, MotionControl } from "@/components/motion-effects";
import { SiteHeader } from "@/components/site-header";

export function SiteChrome({ children, footer, phone }: { children: ReactNode; footer: ReactNode; phone: string }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  if (isAdmin) return <>{children}</>;
  return (
    <>
      <SmoothScroll />
      <MotionEffects />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader phone={phone} />
      <main id="main-content">{children}</main>
      {footer}
      <MotionControl />
    </>
  );
}
