import { Container } from "@/components/common";

export function CaseStudyApproachSection({ project }) {
  return (
    <section
      aria-labelledby="case-approach-heading"
      className="section-padding border-b border-border"
    >
      <Container>
        <h2
          id="case-approach-heading"
          className="font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text"
        >
          The approach
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {project.approach.map((choice) => (
            <div
              key={choice.title}
              className="rounded-[var(--radius-lg)] border border-border bg-surface p-6"
            >
              <h3 className="font-display text-2xl font-medium text-text">
                {choice.title}
              </h3>
              <p className="mt-3 text-base text-text-muted">
                {choice.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
