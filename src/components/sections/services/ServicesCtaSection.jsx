import { ButtonLink, Container } from "@/components/common";

export function ServicesCtaSection() {
  return (
    <section aria-labelledby="services-cta-heading" className="section-padding">
      <Container>
        <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-8 sm:p-12">
          <div className="max-w-2xl">
            <h2
              id="services-cta-heading"
              className="font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text"
            >
              Tell us what you need built.
            </h2>
            <p className="mt-4 text-base text-text-muted sm:text-lg">
              Share the goal and any tools or systems the new project needs to
              connect to.
            </p>
            <div className="mt-8">
              <ButtonLink href="/contact" variant="primary">
                Start a project
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
