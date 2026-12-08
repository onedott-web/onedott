import { Container } from "@/components/common";

export function AboutHeroSection() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="section-padding border-b border-border"
    >
      <Container>
        <div className="max-w-3xl">
          <h1
            id="about-hero-heading"
            className="font-display text-[length:var(--text-hero)] font-medium leading-[1.02] tracking-[-0.03em] text-text"
          >
            Meet OneDott.
          </h1>
          <p className="mt-6 text-lg text-text-muted sm:text-xl">
            OneDott is a web design and development studio focused on clear
            interfaces and websites that work well on the devices people
            actually use.
          </p>
        </div>
      </Container>
    </section>
  );
}
