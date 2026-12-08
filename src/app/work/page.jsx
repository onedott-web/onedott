import { WorkCtaSection } from "@/components/sections/work/WorkCtaSection";
import { WorkFeaturedSection } from "@/components/sections/work/WorkFeaturedSection";
import { WorkHeroSection } from "@/components/sections/work/WorkHeroSection";
import { WorkIndexSection } from "@/components/sections/work/WorkIndexSection";
import { PROJECTS } from "@/data/projects";

export const metadata = {
  title: "Work",
  description:
    "Explore websites, e-commerce stores, and web applications built by OneDott, with the story behind each build.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: "Selected Work | OneDott",
    description:
      "Explore websites, online stores, and web applications built by OneDott.",
    url: "/work",
  },
};

export default function WorkPage() {
  const featured =
    PROJECTS.find((project) => project.featured) || PROJECTS[0];

  return (
    <main>
      <WorkHeroSection />
      <WorkFeaturedSection project={featured} />
      <WorkIndexSection />
      <WorkCtaSection />
    </main>
  );
}
