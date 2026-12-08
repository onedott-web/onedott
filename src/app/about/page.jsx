import { AboutCtaSection } from "@/components/sections/about/AboutCtaSection";
import { AboutHeroSection } from "@/components/sections/about/AboutHeroSection";
import { AboutPeopleSection } from "@/components/sections/about/AboutPeopleSection";
import { AboutPrinciplesSection } from "@/components/sections/about/AboutPrinciplesSection";
import { AboutStorySection } from "@/components/sections/about/AboutStorySection";

export const metadata = {
  title: "About",
  description:
    "Meet OneDott, a web design and development studio focused on clear interfaces and websites that work well across devices.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | OneDott",
    description:
      "OneDott brings design and development into the same conversation so interface, content, and code work together from the start.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <main>
      <AboutHeroSection />
      <AboutStorySection />
      <AboutPeopleSection />
      <AboutPrinciplesSection />
      <AboutCtaSection />
    </main>
  );
}
