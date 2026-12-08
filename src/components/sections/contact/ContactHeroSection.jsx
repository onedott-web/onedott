import { Container } from "@/components/common";

export function ContactHeroSection() {
  return (
    <section
      aria-labelledby="contact-hero-heading"
      className="section-padding border-b border-border"
    >
      <Container>
        <div className="max-w-3xl">
          <h1
            id="contact-hero-heading"
            className="font-display text-[length:var(--text-hero)] font-medium leading-[1.02] tracking-[-0.03em] text-text"
          >
            Let’s talk about your project.
          </h1>
          <p className="mt-6 text-lg text-text-muted sm:text-xl">
            Share what you want to build, who it’s for, and any deadline you’re
            working toward.
          </p>
        </div>
      </Container>
    </section>
  );
}
