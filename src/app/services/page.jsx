import { ServicesCtaSection } from "@/components/sections/services/ServicesCtaSection";
import { ServicesHeroSection } from "@/components/sections/services/ServicesHeroSection";
import { ServicesOfferingSection } from "@/components/sections/services/ServicesOfferingSection";
import { ServicesProcessSection } from "@/components/sections/services/ServicesProcessSection";
import { ServicesRelevantWorkSection } from "@/components/sections/services/ServicesRelevantWorkSection";
import { SERVICES } from "@/data/site";

export const metadata = {
  title: "Services",
  description:
    "Website design and development, e-commerce stores, and custom web applications built by OneDott.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Services | OneDott",
    description:
      "From a business website to a custom web application, OneDott helps you plan, design, and build the experience your users need.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <main>
      <ServicesHeroSection />
      {SERVICES.map((service) => (
        <ServicesOfferingSection key={service.id} service={service} />
      ))}
      <ServicesProcessSection />
      <ServicesRelevantWorkSection />
      <ServicesCtaSection />
    </main>
  );
}
