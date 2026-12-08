import { ContactEnquirySection } from "@/components/sections/contact/ContactEnquirySection";
import { ContactHeroSection } from "@/components/sections/contact/ContactHeroSection";

export const metadata = {
  title: "Contact",
  description:
    "Start a project with OneDott. Share what you want to build, who it is for, and any target timeline.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | OneDott",
    description:
      "Share what you want to build, who it is for, and any deadline you are working toward.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main>
      <ContactHeroSection />
      <ContactEnquirySection />
    </main>
  );
}
