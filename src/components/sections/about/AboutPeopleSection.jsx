import { Container } from "@/components/common";

export function AboutPeopleSection() {
  return (
    <section
      aria-labelledby="people-heading"
      className="section-padding border-b border-border"
    >
      <Container>
        <h2
          id="people-heading"
          className="font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text"
        >
          People
        </h2>
        <div className="mt-8 max-w-2xl rounded-[var(--radius-lg)] border border-border bg-surface p-6 sm:p-8">
          <h3 className="font-display text-2xl font-medium text-text">
            Alkama Sunasara
          </h3>
          <p className="mt-1 text-sm text-[var(--brand-light-blue)]">
            Founder — Design &amp; Development
          </p>
          <p className="mt-4 text-base text-text-muted">
            Alkama Sunasara works across web design and development, from
            planning the interface to building it.
          </p>
        </div>
      </Container>
    </section>
  );
}
