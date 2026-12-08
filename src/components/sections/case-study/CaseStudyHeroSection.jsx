import { Badge, ButtonLink, Container } from "@/components/common";

export function CaseStudyHeroSection({ project }) {
  return (
    <section
      aria-labelledby="case-hero-heading"
      className="section-padding border-b border-border"
    >
      <Container>
        <div className="max-w-3xl">
          <Badge variant="blue">{project.category}</Badge>
          <h1
            id="case-hero-heading"
            className="mt-5 font-display text-[length:var(--text-hero)] font-medium leading-[1.02] tracking-[-0.03em] text-text"
          >
            {project.name}
          </h1>
          <p className="mt-6 text-lg text-text-muted sm:text-xl">
            {project.summary}
          </p>
          {project.liveUrl ? (
            <div className="mt-8">
              <ButtonLink
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
              >
                Visit live site
              </ButtonLink>
            </div>
          ) : null}
        </div>

        <div className="mt-10 flex aspect-[16/9] items-center justify-center rounded-[var(--radius-lg)] border border-border bg-surface text-sm text-text-muted">
          {project.name} cover visual
        </div>
      </Container>
    </section>
  );
}
