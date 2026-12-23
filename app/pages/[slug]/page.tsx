import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getEntry, getEntries } from "@/lib/content";

export async function generateStaticParams() {
  return (await getEntries("pages")).filter((item) => item.slug !== "about").map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = await getEntry("pages", slug);
  return page ? { title: page.title, description: page.summary ?? undefined } : {};
}

export default async function ContentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getEntry("pages", slug);
  if (!page || !page.published || page.slug === "about") notFound();
  return (
    <>
      <section className="inner-hero"><div className="wrap"><p className="eyebrow eyebrow-light"><span className="eyebrow-line" />FERGUSON ROOFING</p><h1>{page.title}</h1><p>{page.summary}</p></div></section>
      <section className="content-section"><div className="wrap"><div className="content-two-col"><h2>Thoughtful work.<br /><em>Clear communication.</em></h2><div className="content-body">{page.body}</div></div>{page.imageUrl && <div className="content-image"><Image src={page.imageUrl} alt={page.title} fill sizes="100vw" /></div>}</div></section>
      <section className="detail-cta"><div className="wrap"><h2>Let’s talk about your project.</h2><Link className="button button-copper" href="/contact#estimate">Request an estimate <span>↗</span></Link></div></section>
    </>
  );
}
