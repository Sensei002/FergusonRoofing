"use client";

import Link from "next/link";

export function MobileContactBar({ phone }: { phone: string }) {
  const telephone = phone.replace(/[^+0-9]/g, "");
  return (
    <div className="mobile-contact-bar" aria-label="Quick contact options">
      <a href={"tel:" + telephone}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 3.8 9.5 7.5 8 9.2c1.1 2.2 2.7 3.8 4.9 4.9l1.7-1.5 3.7 2.3-.7 3.1c-.2.8-.9 1.3-1.7 1.3C9 19 5 15 4.7 8.1c0-.8.5-1.5 1.3-1.7l1.2-2.6Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg> Call</a>
      <Link href="/contact#estimate">Request a free estimate <span aria-hidden="true">↗</span></Link>
    </div>
  );
}
