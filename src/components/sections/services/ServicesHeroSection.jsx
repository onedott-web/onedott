import { Container } from "@/components/common";

export function ServicesHeroSection() {
  return (
    <section
      aria-labelledby="services-hero-heading"
      className="section-padding border-b border-border"
    >
      <Container>
        <div className="max-w-3xl">
          <h1
            id="services-hero-heading"
            className="font-display text-[length:var(--text-hero)] font-medium leading-[1.02] tracking-[-0.03em] text-text"
          >
            Design and development for the web.
          </h1>
          <p className="mt-6 text-lg text-text-muted sm:text-xl">
            From a business website to a custom web application, we help you
            plan, design, and build the experience your users need.
          </p>
        </div>
      </Container>
    </section>
  );
}
