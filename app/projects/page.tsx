import Image from "next/image";
import type { Metadata } from "next";
import { getEntries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Roofing Projects",
  description: "Explore selected roofing projects shared by Ferguson Roofing."
};

export default async function ProjectsPage() {
  const projects = await getEntries("projects");
  return (
    <>
      <section className="inner-hero"><div className="wrap"><p className="eyebrow eyebrow-light"><span className="eyebrow-line" />SELECTED WORK</p><h1>Roofing, made<br />to belong.</h1><p>A look at projects shared by the Ferguson Roofing team. Ask about the right roofing approach for your property.</p></div></section>
      <section className="content-section"><div className="wrap"><div className="project-grid">{projects.length ? projects.map((project) => <article className="project-card" key={project.slug}><div className="project-image">{project.imageUrl && <Image src={project.imageUrl} alt={project.title} fill sizes="(max-width: 800px) 100vw, 50vw" />}</div><div><span>{String(project.data.category ?? "ROOFING PROJECT")}</span><h3>{project.title}</h3><p>{project.summary}</p></div></article>) : <p className="admin-empty">Project photographs and details will appear here as they are added and approved by Ferguson Roofing.</p>}</div></div></section>
    </>
  );
}
