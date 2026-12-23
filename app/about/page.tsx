import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { getEntry } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Story",
  description: "Discover Ferguson Roofing's family-owned New Hampshire roofing heritage, founded in 1969."
};

export default async function AboutPage() {
  const page = await getEntry("pages", "about");
  const title = page?.title ?? "A family tradition of doing the job right";
  const body = page?.body ?? "";
  return (
    <>
      <section className="inner-hero"><div className="wrap"><p className="eyebrow eyebrow-light"><span className="eyebrow-line" />OUR STORY · ESTABLISHED 1969</p><h1>{title}</h1><p>{page?.summary}</p></div></section>
      <section className="content-section"><div className="wrap">
        <div className="content-two-col"><h2>Experience in the details.<br /><em>Care in every roof.</em></h2><div className="content-body">{body}</div></div>
        {page?.imageUrl && <div className="content-image"><Image src={page.imageUrl} alt="New England home representing Ferguson Roofing's local heritage" fill sizes="100vw" /></div>}
      </div></section>
      <section className="detail-cta"><div className="wrap"><h2>Have a roofing project in mind?</h2><Link className="button button-copper" href="/contact#estimate">Request a free estimate <span>↗</span></Link></div></section>
    </>
  );
}
