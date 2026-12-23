import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getEntry, getEntries } from "@/lib/content";

export async function generateStaticParams() {
  return (await getEntries("services")).map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = await getEntry("services", slug);
  return item ? { title: item.title, description: item.summary ?? undefined } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getEntry("services", slug);
  if (!item || !item.published) notFound();

  return (
    <>
      <section className="inner-hero"><div className="wrap"><p className="eyebrow eyebrow-light"><span className="eyebrow-line" />FERGUSON ROOFING · SERVICES</p><h1>{item.title}</h1><p>{item.summary}</p></div></section>
      <section className="content-section"><div className="wrap">
        <div className="content-two-col"><h2>Considered solutions.<br /><em>Careful workmanship.</em></h2><div className="content-body">{item.body}</div></div>
        {item.imageUrl && <div className="content-image"><Image src={item.imageUrl} alt={item.title} fill sizes="100vw" /></div>}
      </div></section>
      <section className="detail-cta"><div className="wrap"><h2>Let’s discuss your property.</h2><Link className="button button-copper" href="/contact#estimate">Request a free estimate <span>↗</span></Link></div></section>
    </>
  );
}
