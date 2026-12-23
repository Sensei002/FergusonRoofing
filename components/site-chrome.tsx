"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SmoothScroll } from "@/components/smooth-scroll";
import { MotionEffects, MotionControl } from "@/components/motion-effects";
import { SiteHeader } from "@/components/site-header";

export function SiteChrome({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  if (isAdmin) return <>{children}</>;
  return (
    <>
      <SmoothScroll />
      <MotionEffects />
      <SiteHeader />
      <main>{children}</main>
      {footer}
      <MotionControl />
    </>
  );
}
