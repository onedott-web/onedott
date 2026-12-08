import Link from "next/link";
import { Badge, ButtonLink, Container } from "@/components/common";
import { PROJECTS } from "@/data/projects";

export function ServicesRelevantWorkSection() {
  const relevantProjects = PROJECTS.slice(0, 2);

  return (
    <section
      aria-labelledby="relevant-work-heading"
      className="section-padding border-b border-border"
    >
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2
            id="relevant-work-heading"
            className="font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text"
          >
            Relevant work.
          </h2>
          <ButtonLink href="/work" variant="outline">
            View work
          </ButtonLink>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {relevantProjects.map((project) => (
            <article
              key={project.slug}
              className="rounded-[var(--radius-lg)] border border-border bg-surface p-6"
            >
              <Badge variant="blue">{project.category}</Badge>
              <h3 className="mt-4 font-display text-2xl font-medium text-text">
                <Link
                  href={`/work/${project.slug}`}
                  className="text-text no-underline hover:text-[var(--brand-light-blue)]"
                >
                  {project.name}
                </Link>
              </h3>
              <p className="mt-2 text-base text-text-muted">
                {project.summary}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
