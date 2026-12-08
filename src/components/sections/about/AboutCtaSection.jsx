import { ButtonLink, Container } from "@/components/common";

export function AboutCtaSection() {
  return (
    <section aria-labelledby="about-cta-heading" className="section-padding">
      <Container>
        <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-8 sm:p-12">
          <h2
            id="about-cta-heading"
            className="font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text"
          >
            See how we work.
          </h2>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="/work" variant="secondary">
              View selected work
            </ButtonLink>
            <ButtonLink href="/contact" variant="primary">
              Start a project
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
