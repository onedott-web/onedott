import { Container } from "@/components/common";

export function CaseStudyChallengeSection({ project }) {
  return (
    <section
      aria-labelledby="case-challenge-heading"
      className="section-padding border-b border-border"
    >
      <Container>
        <div className="max-w-3xl">
          <h2
            id="case-challenge-heading"
            className="font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text"
          >
            The challenge
          </h2>
          <p className="mt-5 text-base text-text-muted sm:text-lg">
            {project.challenge}
          </p>
        </div>
      </Container>
    </section>
  );
}
