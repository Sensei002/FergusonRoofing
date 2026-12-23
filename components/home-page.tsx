import Image from "next/image";
import Link from "next/link";
import type { CmsEntry } from "@/lib/types";

type Props = {
  services: CmsEntry[];
  materials: CmsEntry[];
  testimonials: CmsEntry[];
  faqs: CmsEntry[];
  projects: CmsEntry[];
  settings?: CmsEntry;
};

const fallbackHero = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=90";

function revealWords(value: string) {
  return value.split(/(\\s+)/).map((segment, index) => {
    if (!segment.trim()) return segment;
    return (
      <span className="word-mask" key={index}>
        <span className="word-reveal">{segment}</span>
      </span>
    );
  });
}

export function HomePage({ services, materials, testimonials, faqs, projects, settings }: Props) {
  const config = settings?.data ?? {};
  const phone = String(config.phone ?? "(603) 399-4470");
  const email = String(config.email ?? "TJ@FergusonRoof.com");
  const eyebrow = String(config.eyebrow ?? "FAMILY-OWNED ROOFING CRAFTSMANSHIP SINCE 1969");
  const title = String(config.heroTitle ?? "Roofing built on craftsmanship. Trusted through generations.");
  const description = String(config.heroDescription ?? "Thoughtful roofing solutions for New Hampshire homes and businesses, shaped by decades of experience.");
  const heroImageUrl = String(config.heroImageUrl ?? fallbackHero);
  const introEyebrow = String(config.introEyebrow ?? "A ROOFING TRADITION");
  const [introFirst, introSecond] = String(config.introTitle ?? "More than a roof.|A commitment to doing it right.").split("|");
  const introBody = String(config.introBody ?? "Ferguson Roofing began in 1969 with Ted Ferguson and a belief that good work should speak for itself.");
  const introImageUrl = String(config.introImageUrl ?? "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85");
  const craftsmanshipEyebrow = String(config.craftsmanshipEyebrow ?? "THE FERGUSON APPROACH");
  const craftParts = String(config.craftsmanshipTitle ?? "Some things are|worth doing|the old-school way.").split("|");
  const craftsmanshipBody = String(config.craftsmanshipBody ?? "Tools and products change. Careful workmanship never goes out of style.");
  const craftsmanshipImageUrl = String(config.craftsmanshipImageUrl ?? "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1800&q=85");
  const ctaEyebrow = String(config.ctaEyebrow ?? "LET’S TALK ABOUT YOUR ROOF");
  const ctaParts = String(config.ctaTitle ?? "Start with a|conversation.").split("|");
  const ctaBody = String(config.ctaBody ?? "Tell us a little about your project. We’ll help you take the next step.");
  const ctaImageUrl = String(config.ctaImageUrl ?? "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=85");
  const serviceArea = String(config.serviceArea ?? "Cheshire County and surrounding communities");
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    name: "Ferguson Roofing",
    url: "https://fergusonroof.com/",
    foundingDate: "1969",
    telephone: phone,
    email,
    description: "Family-owned roofing craftsmanship for residential and commercial properties in New Hampshire.",
    areaServed: serviceArea
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <section className="hero">
        <div className="hero-image" data-parallax>
          <Image src={heroImageUrl} alt="Classic New England home with a carefully detailed roof" fill priority sizes="100vw" />
        </div>
        <div className="hero-shade" />
        <div className="hero-content wrap">
          <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" />{eyebrow}</p>
          <h1 data-word-reveal>{revealWords(title)}</h1>
          <p className="hero-description">{description}</p>
          <div className="hero-actions">
            <Link href="/contact#estimate" className="button button-copper">Request a free estimate <span>↗</span></Link>
            <Link href="/about" className="text-link light-link">Discover our story <span>→</span></Link>
          </div>
          <div className="hero-footnote"><span>WESTMORELAND, NEW HAMPSHIRE</span><span className="hero-footnote-rule" /><span>FAMILY OWNED SINCE 1969</span></div>
        </div>
        <div className="hero-side-note"><span>CRAFTED WITH CARE</span><span>NEW HAMPSHIRE</span></div>
        <svg className="hero-roofline" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 78 L360 78 L720 9 L1080 78 L1440 78" fill="none" stroke="currentColor" strokeWidth="1.5" data-draw-line />
        </svg>
        <a href="#intro" className="scroll-cue"><span>SCROLL TO EXPLORE</span><i /></a>
      </section>

      <section className="trust-strip">
        <div className="wrap trust-grid">
          <div><strong>1969</strong><span>Family-owned heritage</span></div>
          <div><strong>Fully insured</strong><span>Peace of mind</span></div>
          <div><strong>Free estimates</strong><span>Start with a conversation</span></div>
          <div><strong>Residential + commercial</strong><span>Roofing for every kind of property</span></div>
        </div>
      </section>

      <section className="intro-section section-pad" id="intro">
        <div className="wrap intro-grid">
          <div className="intro-image-wrap" data-image-reveal>
            <Image src={introImageUrl} alt="New England home framed by mature trees" fill sizes="(max-width: 800px) 100vw, 48vw" />
            <div className="image-stamp"><span>FAMILY OWNED</span><strong>Since<br />1969</strong></div>
          </div>
          <div className="intro-copy">
            <p className="eyebrow" data-reveal><span className="eyebrow-line dark-line" />{introEyebrow}</p>
            <h2 data-word-reveal>{revealWords(introFirst)}<br /><em>{revealWords(introSecond)}</em></h2>
            <p data-reveal>{introBody}</p>
            <Link href="/about" className="text-link" data-reveal>Meet Ferguson Roofing <span>→</span></Link>
            <div className="intro-number"><span>01</span><span>OUR STORY</span></div>
          </div>
        </div>
      </section>

      <section className="services-section section-pad" data-horizontal-section>
        <div className="wrap">
          <div className="section-heading split-heading">
            <div><p className="eyebrow" data-reveal><span className="eyebrow-line dark-line" />WHAT WE DO</p><h2 data-word-reveal>{revealWords("Roofing for the")}<br /><em>{revealWords("long view.")}</em></h2></div>
            <div className="section-aside" data-reveal><p>Every property has its own character. We bring experience and a considered approach to the roofing work that protects it.</p><span>01 — 04 / SERVICES</span></div>
          </div>
          <div className="service-grid" data-horizontal-track role="region" aria-label="Roofing services" tabIndex={0}>
            {services.map((service, index) => (
              <Link href={"/services/" + service.slug} className="service-card" key={service.slug} data-reveal>
                <div className="service-image">
                  {service.imageUrl && <Image src={service.imageUrl} alt={service.title} fill sizes="(max-width: 800px) 100vw, 50vw" />}
                  <span className="card-index">0{index + 1}</span><span className="card-arrow">↗</span>
                </div>
                <div className="service-card-copy"><div><h3>{service.title}</h3><p>{service.summary}</p></div><span className="service-line" /></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="craft-section">
        <div className="craft-image">
          <Image src={craftsmanshipImageUrl} alt="Detailed roofing craftsmanship" fill sizes="(max-width: 800px) 100vw, 55vw" />
        </div>
        <div className="craft-panel">
          <p className="eyebrow eyebrow-light" data-reveal><span className="eyebrow-line" />{craftsmanshipEyebrow}</p>
          <h2 data-word-reveal>{revealWords(craftParts[0])}<br /><em>{revealWords(craftParts[1] ?? "")}</em><br />{revealWords(craftParts[2] ?? "")}</h2>
          <p data-reveal>{craftsmanshipBody}</p>
          <Link href="/about" className="text-link light-link" data-reveal>More about our craftsmanship <span>→</span></Link>
          <div className="craft-mark" aria-hidden="true">
            <svg viewBox="0 0 120 92"><path d="M5 48 60 6l55 42M18 46v40h84V46M47 86V58h26v28" fill="none" stroke="currentColor" strokeWidth="1.3" /><path d="M5 48 60 6l55 42" fill="none" stroke="currentColor" strokeWidth="3" /></svg>
          </div>
        </div>
      </section>

      <section className="materials-section section-pad">
        <div className="wrap">
          <div className="section-heading split-heading">
            <div><p className="eyebrow" data-reveal><span className="eyebrow-line dark-line" />MATERIALS & SYSTEMS</p><h2 data-word-reveal>{revealWords("Made to suit")}<br /><em>{revealWords("the architecture.")}</em></h2></div>
            <div className="section-aside" data-reveal><p>Explore roofing systems with their own texture, character, and considerations. The right choice starts with your building and your goals.</p><span>02 — ROOFING SYSTEMS</span></div>
          </div>
          <div className="material-grid">
            {materials.map((material, index) => (
              <Link href={"/materials/" + material.slug} className={"material-card material-card-" + (index + 1)} key={material.slug} data-horizontal-reveal>
                <div className="material-image">{material.imageUrl && <Image src={material.imageUrl} alt={material.title} fill sizes="(max-width: 800px) 100vw, 33vw" />}<span className="material-number">0{index + 1}</span></div>
                <div className="material-copy"><span>{String(material.data.label ?? "ROOFING SYSTEM")}</span><h3>{material.title}</h3><p>{material.summary}</p><b>Explore material <i>↗</i></b></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {projects.length > 0 && <section className="projects-section section-pad"><div className="wrap"><div className="section-heading split-heading"><div><p className="eyebrow" data-reveal><span className="eyebrow-line dark-line" />SELECTED WORK</p><h2 data-word-reveal>{revealWords("Roofing, made")}<br /><em>{revealWords("to belong.")}</em></h2></div><div className="section-aside" data-reveal><p>A selection of projects shared by the Ferguson Roofing team. Project descriptions and photography should be approved before publication.</p><span>PROJECT GALLERY</span></div></div><div className="project-grid">{projects.map((project) => <article className="project-card" key={project.slug} data-horizontal-reveal><div className="project-image">{project.imageUrl && <Image src={project.imageUrl} alt={project.title} fill sizes="(max-width: 800px) 100vw, 50vw" />}</div><div><span>{String(project.data.category ?? "ROOFING PROJECT")}</span><h3>{project.title}</h3><p>{project.summary}</p></div></article>)}</div></div></section>}

      <section className="heritage-band">
        <div className="wrap heritage-inner">
          <div className="heritage-big" data-reveal>1969</div>
          <div className="heritage-copy" data-reveal><p className="eyebrow eyebrow-light">A LEGACY BUILT ONE ROOF AT A TIME</p><h2>Rooted in New Hampshire.<br /><em>Family-owned since 1969.</em></h2><p>Experience matters. So does the way the work is done. Ferguson Roofing brings both to the conversation.</p></div>
          <svg className="heritage-morph" viewBox="0 0 100 70" aria-hidden="true"><path data-roof-morph d="M4 48 L50 8 L96 48 L88 48 L50 16 L12 48 Z" fill="none" stroke="currentColor" strokeWidth="1.3" /><path d="M4 48 L50 8 L96 48 L88 48 L50 16 L12 48 Z" fill="none" stroke="none" /></svg>
        </div>
      </section>

      <section className="testimonials-section section-pad">
        <div className="wrap">
          <div className="section-heading split-heading">
            <div><p className="eyebrow" data-reveal><span className="eyebrow-line dark-line" />A WORD FROM OUR CUSTOMERS</p><h2 data-word-reveal>{revealWords("Good work")}<br /><em>{revealWords("gets remembered.")}</em></h2></div>
            <div className="section-aside" data-reveal><p>Customer feedback on the original Ferguson Roofing website speaks to thoughtful installation, considerate crews, and care for the property.</p><span>03 — TESTIMONIALS</span></div>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <article className="testimonial-card" key={item.slug} data-horizontal-reveal>
                <span className="quote-mark">“</span><blockquote>{item.body}</blockquote>
                <div className="testimonial-person"><span className="person-initial">{String(item.data.attribution ?? item.title).slice(0, 1)}</span><div><strong>{String(item.data.attribution ?? item.title)}</strong><small>{String(item.data.location ?? item.summary ?? "New Hampshire")}</small></div></div>
              </article>
            ))}
          </div>
          <p className="testimonial-note">Excerpts from customer testimonials published on Ferguson Roofing’s existing website.</p>
        </div>
      </section>

      <section className="faq-section section-pad">
        <div className="wrap faq-layout">
          <div className="faq-intro"><p className="eyebrow" data-reveal><span className="eyebrow-line dark-line" />GOOD TO KNOW</p><h2 data-word-reveal>{revealWords("Questions are")}<br /><em>{revealWords("a good place")}</em><br />{revealWords("to start.")}</h2><p data-reveal>Have something specific in mind? We would be glad to hear about your property and project.</p><Link href="/contact" className="text-link" data-reveal>Ask us a question <span>→</span></Link></div>
          <div className="faq-list">{faqs.slice(0, 5).map((faq, index) => <details key={faq.slug} className="faq-item" data-reveal><summary><span>0{index + 1}</span><strong>{faq.title}</strong><i>+</i></summary><p>{faq.body}</p></details>)}</div>
        </div>
      </section>

      <section className="final-cta">
        <div className="cta-image"><Image src={ctaImageUrl} alt="Beautiful New England residential roof and architecture" fill sizes="100vw" /></div>
        <div className="cta-overlay" />
        <div className="wrap cta-content"><p className="eyebrow eyebrow-light" data-reveal><span className="eyebrow-line" />{ctaEyebrow}</p><h2 data-word-reveal>{revealWords(ctaParts[0])}<br /><em>{revealWords(ctaParts[1] ?? "")}</em></h2><p data-reveal>{ctaBody}</p><div className="hero-actions" data-reveal><Link href="/contact#estimate" className="button button-copper">Request a free estimate <span>↗</span></Link><a href={"tel:" + phone.replace(/[^+0-9]/g, "")} className="text-link light-link">Call {phone} <span>→</span></a></div><span className="cta-area">{serviceArea}</span><a className="cta-email" href={"mailto:" + email}>{email}</a></div>
      </section>
    </>
  );
}
