import type { Metadata } from "next";
import { getEntries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Customer Testimonials",
  description: "Read customer feedback published by Ferguson Roofing."
};

export default async function TestimonialsPage() {
  const testimonials = await getEntries("testimonials");
  return (
    <>
      <section className="inner-hero"><div className="wrap"><p className="eyebrow eyebrow-light"><span className="eyebrow-line" />CUSTOMER NOTES</p><h1>Good work<br />gets remembered.</h1><p>Customer feedback published on Ferguson Roofing’s existing website.</p></div></section>
      <section className="content-section"><div className="wrap"><div className="testimonial-grid">{testimonials.map((item) => <article className="testimonial-card" key={item.slug}><span className="quote-mark">“</span><blockquote>{item.body}</blockquote><div className="testimonial-person"><span className="person-initial">{String(item.data.attribution ?? item.title).slice(0, 1)}</span><div><strong>{String(item.data.attribution ?? item.title)}</strong><small>{String(item.data.location ?? item.summary ?? "New Hampshire")}</small></div></div></article>)}</div><p className="testimonial-note">Selected excerpts. See the original customer correspondence for full testimonials.</p></div></section>
    </>
  );
}
