import { notFound } from "next/navigation";
import { CaseStudyApproachSection } from "@/components/sections/case-study/CaseStudyApproachSection";
import { CaseStudyChallengeSection } from "@/components/sections/case-study/CaseStudyChallengeSection";
import { CaseStudyFactsSection } from "@/components/sections/case-study/CaseStudyFactsSection";
import { CaseStudyHeroSection } from "@/components/sections/case-study/CaseStudyHeroSection";
import { CaseStudyNextProjectSection } from "@/components/sections/case-study/CaseStudyNextProjectSection";
import { CaseStudyShippedOutcomeSection } from "@/components/sections/case-study/CaseStudyShippedOutcomeSection";
import { getNextProject, getProjectBySlug, PROJECTS } from "@/data/projects";
import { SITE_CONFIG } from "@/data/site";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.name} — Case Study`,
    description: project.summary,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} | ${SITE_CONFIG.name}`,
      description: project.summary,
      url: `/work/${project.slug}`,
      type: "article",
    },
  };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_CONFIG.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Work",
            item: `${SITE_CONFIG.url}/work`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.name,
            item: `${SITE_CONFIG.url}/work/${project.slug}`,
          },
        ],
      },
      {
        "@type": "CreativeWork",
        name: project.name,
        description: project.summary,
        creator: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
        },
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CaseStudyHeroSection project={project} />
      <CaseStudyFactsSection project={project} />
      <CaseStudyChallengeSection project={project} />
      <CaseStudyApproachSection project={project} />
      <CaseStudyShippedOutcomeSection project={project} />
      <CaseStudyNextProjectSection nextProject={nextProject} />
    </main>
  );
}
