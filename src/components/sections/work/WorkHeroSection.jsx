import { Container } from "@/components/common";

export function WorkHeroSection() {
  return (
    <section
      aria-labelledby="work-hero-heading"
      className="section-padding border-b border-border"
    >
      <Container>
        <div className="max-w-3xl">
          <h1
            id="work-hero-heading"
            className="font-display text-[length:var(--text-hero)] font-medium leading-[1.02] tracking-[-0.03em] text-text"
          >
            Selected work.
          </h1>
          <p className="mt-6 text-lg text-text-muted sm:text-xl">
            Explore websites, stores, and applications, with the story behind
            each build.
          </p>
        </div>
      </Container>
    </section>
  );
}
