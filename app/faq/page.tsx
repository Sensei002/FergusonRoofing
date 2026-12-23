import type { Metadata } from "next";
import { getEntries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Roofing FAQs",
  description: "Answers to common questions about roofing materials, estimates, repairs, and service areas."
};

export default async function FaqPage() {
  const faqs = await getEntries("faqs");
  return (
    <>
      <section className="inner-hero"><div className="wrap"><p className="eyebrow eyebrow-light"><span className="eyebrow-line" />HELPFUL INFORMATION</p><h1>Questions are<br />a good place to start.</h1><p>Some helpful starting points for planning a roofing project.</p></div></section>
      <section className="content-section"><div className="wrap"><div className="faq-list">{faqs.map((faq, index) => <details key={faq.slug} className="faq-item"><summary><span>{String(index + 1).padStart(2, "0")}</span><strong>{faq.title}</strong><i>+</i></summary><p>{faq.body}</p></details>)}</div></div></section>
    </>
  );
}
