"use client";

import Link from "next/link";

export function MobileContactBar({ phone }: { phone: string }) {
  const telephone = phone.replace(/[^+0-9]/g, "");
  return (
    <div className="mobile-contact-bar" aria-label="Quick contact options">
      <a href={"tel:" + telephone}><span aria-hidden="true">⌕</span> Call</a>
      <Link href="/contact#estimate">Request a free estimate <span aria-hidden="true">↗</span></Link>
    </div>
  );
}
