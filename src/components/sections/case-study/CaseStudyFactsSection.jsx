import { Container } from "@/components/common";

export function CaseStudyFactsSection({ project }) {
  return (
    <section
      aria-labelledby="case-facts-heading"
      className="border-b border-border py-12"
    >
      <Container>
        <h2 id="case-facts-heading" className="sr-only">
          Project facts
        </h2>
        <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-text-muted">
              Client / Product
            </dt>
            <dd className="mt-2 text-base font-medium text-text">
              {project.client}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-text-muted">
              Contribution
            </dt>
            <dd className="mt-2 text-base text-text">{project.role}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-text-muted">
              Date
            </dt>
            <dd className="mt-2 text-base text-text">{project.date}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-text-muted">
              Team credits
            </dt>
            <dd className="mt-2 text-base text-text">{project.teamCredits}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-text-muted">
              Stack
            </dt>
            <dd className="mt-2 text-base text-text">
              {project.stack.join(", ")}
            </dd>
          </div>
        </dl>
      </Container>
    </section>
  );
}
