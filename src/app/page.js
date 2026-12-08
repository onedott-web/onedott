import { HomeApproachSection } from "@/components/sections/home/HomeApproachSection";
import { HomeClosingCtaSection } from "@/components/sections/home/HomeClosingCtaSection";
import { HomeFaqSection } from "@/components/sections/home/HomeFaqSection";
import { HomeHeroWorkStage } from "@/components/sections/home/HomeHeroWorkStage";
import { HomeProcessSection } from "@/components/sections/home/HomeProcessSection";
import { HomeServicesSection } from "@/components/sections/home/HomeServicesSection";
import { HOME_FAQS, SITE_CONFIG } from "@/data/site";

export const metadata = {
  title: `${SITE_CONFIG.name} — We design and build for the web`,
  description: SITE_CONFIG.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${SITE_CONFIG.name} — We design and build for the web`,
    description: SITE_CONFIG.description,
    url: "/",
  },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
        email: SITE_CONFIG.email,
        description: SITE_CONFIG.tagline,
      },
      {
        "@type": "FAQPage",
        mainEntity: HOME_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeHeroWorkStage />
      <HomeServicesSection />
      <HomeApproachSection />
      <HomeProcessSection />
      <HomeFaqSection />
      <HomeClosingCtaSection />
    </main>
  );
}
