import { PrivacyContentSection } from "@/components/sections/privacy/PrivacyContentSection";
import { PrivacyHeroSection } from "@/components/sections/privacy/PrivacyHeroSection";

export const metadata = {
  title: "Privacy Policy",
  description:
    "How OneDott handles information when you visit the website or contact us.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main>
      <PrivacyHeroSection />
      <PrivacyContentSection />
    </main>
  );
}
