import { HomePage } from "@/components/home-page";
import { getEntries } from "@/lib/content";

export default async function Page() {
  const [services, materials, testimonials, faqs, projects, settings] = await Promise.all([
    getEntries("services"),
    getEntries("materials"),
    getEntries("testimonials"),
    getEntries("faqs"),
    getEntries("projects"),
    getEntries("site_settings")
  ]);
  return (
    <HomePage
      services={services}
      materials={materials}
      testimonials={testimonials}
      faqs={faqs}
      projects={projects}
      settings={settings[0]}
    />
  );
}
