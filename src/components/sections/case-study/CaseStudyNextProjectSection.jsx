import { ButtonLink, Container } from "@/components/common";

export function CaseStudyNextProjectSection({ nextProject }) {
  return (
    <section aria-labelledby="next-project-heading" className="section-padding">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-[var(--radius-lg)] border border-border bg-surface p-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-text-muted">
              Next project
            </p>
            <h2
              id="next-project-heading"
              className="mt-2 font-display text-3xl font-medium text-text"
            >
              {nextProject ? nextProject.name : "Explore more work"}
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            {nextProject ? (
              <ButtonLink href={`/work/${nextProject.slug}`} variant="primary">
                View next project
              </ButtonLink>
            ) : null}
            <ButtonLink href="/work" variant="outline">
              Back to all work
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
