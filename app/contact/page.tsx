import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact & Free Roofing Estimates",
  description: "Contact Ferguson Roofing in Westmoreland, New Hampshire to discuss residential and commercial roofing projects."
};

export default function ContactPage() {
  return (
    <>
      <section className="inner-hero"><div className="wrap"><p className="eyebrow eyebrow-light"><span className="eyebrow-line" />GET IN TOUCH</p><h1>Let’s talk about<br />your roof.</h1><p>Tell us what you are planning, what you are noticing, or what you would like to learn. Start with a conversation.</p></div></section>
      <section className="content-section" id="estimate"><div className="wrap contact-layout">
        <aside className="contact-intro"><p className="eyebrow"><span className="eyebrow-line dark-line" />CONTACT FERGUSON ROOFING</p><h2>Good projects<br /><em>start here.</em></h2><p>Ferguson Roofing offers free estimates according to its existing website. Share a few project details and the team can follow up.</p>
          <div className="contact-details"><div><span>Call the office</span><a href="tel:+16033994470">(603) 399-4470</a></div><div><span>Additional contact</span><a href="tel:+16032095699">(603) 209-5699</a></div><div><span>Email</span><a href="mailto:TJ@FergusonRoof.com">TJ@FergusonRoof.com</a></div><div><span>Mailing address</span><strong>PO Box 81<br />Westmoreland, NH 03467</strong></div></div>
        </aside>
        <ContactForm />
      </div></section>
    </>
  );
}
