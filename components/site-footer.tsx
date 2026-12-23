import Link from "next/link";

export function SiteFooter({ phone = "(603) 399-4470", email = "TJ@FergusonRoof.com", address = "PO Box 81, Westmoreland, NH 03467" }: { phone?: string; email?: string; address?: string }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand-block">
            <Link href="/" className="brand brand-light">
              <span className="brand-mark"><svg viewBox="0 0 52 42" aria-hidden="true"><path d="M3 22 26 4l23 18M10 20v18h32V20M20 38V25h12v13" fill="none" stroke="currentColor" strokeWidth="2.5" /></svg></span>
              <span className="brand-copy"><strong>FERGUSON</strong><small>ROOFING · EST. 1969</small></span>
            </Link>
            <p>Family-owned roofing craftsmanship for New Hampshire homes and businesses since 1969.</p>
          </div>
          <div className="footer-column"><span className="footer-label">Explore</span><Link href="/about">Our story</Link><Link href="/services/residential-roofing">Residential roofing</Link><Link href="/services/commercial-roofing">Commercial roofing</Link><Link href="/projects">Selected projects</Link><Link href="/testimonials">Customer testimonials</Link><Link href="/faq">Roofing FAQs</Link><Link href="/contact">Contact</Link></div>
          <div className="footer-column"><span className="footer-label">Roofing systems</span><Link href="/materials/standing-seam-metal">Standing seam metal</Link><Link href="/materials/natural-slate">Natural slate</Link><Link href="/materials/asphalt-shingles">Asphalt shingles</Link><Link href="/materials/wood-shake">Wood shake</Link></div>
          <div className="footer-column footer-contact"><span className="footer-label">Start a conversation</span><a href={"tel:" + phone.replace(/[^+0-9]/g, "")}>{phone}</a><a href={"mailto:" + email}>{email}</a><p>{address}</p><Link className="footer-arrow-link" href="/contact#estimate">Request a free estimate <span>↗</span></Link></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Ferguson Roofing. All rights reserved.</span><span>New Hampshire · Family owned since 1969</span><Link href="/admin/login">Admin</Link></div>
      </div>
    </footer>
  );
}
