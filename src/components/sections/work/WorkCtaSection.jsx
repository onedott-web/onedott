import { ButtonLink, Container } from "@/components/common";

export function WorkCtaSection() {
  return (
    <section aria-labelledby="work-cta-heading" className="section-padding">
      <Container>
        <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-8 sm:p-12">
          <h2
            id="work-cta-heading"
            className="font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text"
          >
            Have a similar project in mind?
          </h2>
          <p className="mt-4 text-base text-text-muted sm:text-lg">
            Tell us what you’d like to build.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact" variant="primary">
              Start a project
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
