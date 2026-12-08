import { Container } from "@/components/common";

export function CaseStudyShippedOutcomeSection({ project }) {
  return (
    <section
      aria-labelledby="case-shipped-heading"
      className="section-padding border-b border-border"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <h2
              id="case-shipped-heading"
              className="font-display text-3xl font-medium text-text"
            >
              What shipped
            </h2>
            <ul className="mt-5 space-y-3 pl-5 text-base text-text-muted">
              {project.shipped.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl font-medium text-text">
              Outcome
            </h2>
            <p className="mt-5 text-base text-text-muted sm:text-lg">
              {project.outcome}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
