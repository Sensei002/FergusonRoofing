"use client";

import { useState, type FormEvent } from "react";

const services = [
  "Residential Roofing", "Commercial Roofing", "Roof Repair", "Roof Restoration",
  "Standing Seam Metal Roofing", "Slate Roofing", "Asphalt / Architectural Shingles",
  "Wood Shake Roofing", "Not sure yet"
];

export function ContactForm() {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{ kind: "success" | "error"; message: string } | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setStatus(null);
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Your request could not be submitted. Please call us instead.");
      form.reset();
      setStatus({ kind: "success", message: "Thank you. Your estimate request has been received." });
    } catch (error) {
      setStatus({ kind: "error", message: error instanceof Error ? error.message : "Something went wrong. Please call us instead." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="estimate-form" onSubmit={submit}>
      <div className="form-heading"><span className="eyebrow">TELL US ABOUT YOUR PROJECT</span><h2>Let’s talk about your roof.</h2><p>Share a few details and the Ferguson Roofing team can follow up about your project.</p></div>
      <div className="form-grid">
        <label>Full name *<input name="name" required autoComplete="name" placeholder="Your name" maxLength={180} /></label>
        <label>Email address *<input name="email" required type="email" autoComplete="email" placeholder="you@example.com" maxLength={240} /></label>
        <label>Phone number *<input name="phone" required type="tel" autoComplete="tel" placeholder="(603) 555-0123" maxLength={80} /></label>
        <label>Property type<select name="propertyType" defaultValue=""><option value="">Select property type</option><option>Residential</option><option>Commercial</option><option>Industrial / Municipal</option><option>Other</option></select></label>
        <label className="form-wide">What can we help with? *<select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map((service) => <option key={service}>{service}</option>)}</select></label>
        <label>Property ZIP code<input name="zipCode" placeholder="03467" maxLength={20} autoComplete="postal-code" /></label>
        <label>Preferred contact method<select name="contactMethod" defaultValue="Email"><option>Email</option><option>Phone</option><option>Either</option></select></label>
        <label className="form-wide">Tell us a little about the project *<textarea name="message" required rows={5} placeholder="What are you noticing? What kind of roof or project do you have in mind?" maxLength={5000} /></label>
      </div>
      <input type="text" name="website" className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form-submit-row"><button className="button button-copper" type="submit" disabled={busy}>{busy ? "Sending request…" : "Send estimate request"} <span>↗</span></button><small>Prefer to speak with someone? <a href="tel:+16033994470">(603) 399-4470</a></small></div>
      {status && <p className={"form-status " + status.kind} role="status">{status.message}</p>}
      <p className="form-privacy">Your information is used only to respond to this project enquiry.</p>
    </form>
  );
}
