import { Container } from "@/components/common";
import { WorkIndex } from "@/components/work/WorkIndex";
import { PROJECT_CATEGORIES, PROJECTS } from "@/data/projects";

export function WorkIndexSection() {
  return (
    <section
      aria-labelledby="project-index-heading"
      className="section-padding border-b border-border"
    >
      <Container>
        <h2
          id="project-index-heading"
          className="font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text"
        >
          All projects
        </h2>
        <div className="mt-8">
          <WorkIndex projects={PROJECTS} categories={PROJECT_CATEGORIES} />
        </div>
      </Container>
    </section>
  );
}
