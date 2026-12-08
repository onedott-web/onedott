import { Container } from "@/components/common";

export function PrivacyHeroSection() {
  return (
    <section
      aria-labelledby="privacy-hero-heading"
      className="section-padding border-b border-border"
    >
      <Container>
        <div className="max-w-3xl">
          <h1
            id="privacy-hero-heading"
            className="font-display text-[length:var(--text-hero)] font-medium leading-[1.02] tracking-[-0.03em] text-text"
          >
            Privacy Policy
          </h1>
          <p className="mt-6 text-lg text-text-muted sm:text-xl">
            This page explains how OneDott handles information when you visit
            the website or contact us.
          </p>
        </div>
      </Container>
    </section>
  );
}
