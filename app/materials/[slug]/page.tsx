import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getEntry, getEntries } from "@/lib/content";

export async function generateStaticParams() {
  return (await getEntries("materials")).map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = await getEntry("materials", slug);
  return item ? { title: item.title, description: item.summary ?? undefined } : {};
}

export default async function MaterialPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getEntry("materials", slug);
  if (!item || !item.published) notFound();

  return (
    <>
      <section className="inner-hero"><div className="wrap"><p className="eyebrow eyebrow-light"><span className="eyebrow-line" />ROOFING SYSTEMS</p><h1>{item.title}</h1><p>{item.summary}</p></div></section>
      <section className="content-section"><div className="wrap">
        <div className="content-two-col"><h2>Choose with confidence.<br /><em>Start with a conversation.</em></h2><div className="content-body">{item.body}</div></div>
        {item.imageUrl && <div className="content-image"><Image src={item.imageUrl} alt={item.title} fill sizes="100vw" /></div>}
      </div></section>
      <section className="detail-cta"><div className="wrap"><h2>Explore the right system for your roof.</h2><Link className="button button-copper" href="/contact#estimate">Talk with Ferguson Roofing <span>↗</span></Link></div></section>
    </>
  );
}
