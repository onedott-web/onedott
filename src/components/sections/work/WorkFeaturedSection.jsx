import { Badge, ButtonLink, Container } from "@/components/common";

export function WorkFeaturedSection({ project }) {
  if (!project) return null;

  return (
    <section
      aria-labelledby="featured-project-heading"
      className="section-padding border-b border-border"
    >
      <Container>
        <h2
          id="featured-project-heading"
          className="font-display text-2xl font-medium text-text"
        >
          Featured project
        </h2>

        <article className="mt-6 grid grid-cols-1 gap-8 rounded-[var(--radius-lg)] border border-border bg-surface p-6 sm:p-8 lg:grid-cols-2 lg:items-center">
          <div className="flex aspect-[16/10] items-center justify-center rounded-[var(--radius-sm)] border border-border bg-surface-raised text-sm text-text-muted">
            {project.name} lead visual
          </div>
          <div>
            <Badge variant="orange">{project.category}</Badge>
            <h3 className="mt-4 font-display text-3xl font-medium text-text">
              {project.name}
            </h3>
            <p className="mt-3 text-base text-text-muted">{project.summary}</p>
            <div className="mt-6">
              <ButtonLink href={`/work/${project.slug}`} variant="primary">
                View case study
              </ButtonLink>
            </div>
          </div>
        </article>
      </Container>
    </section>
  );
}
