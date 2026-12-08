import { Container } from "@/components/common";
import { PROCESS_STEPS } from "@/data/site";

export function ServicesProcessSection() {
  return (
    <section
      aria-labelledby="how-we-work-heading"
      className="section-padding border-b border-border"
    >
      <Container>
        <div className="max-w-2xl">
          <h2
            id="how-we-work-heading"
            className="font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text"
          >
            A clear process from brief to launch.
          </h2>
        </div>

        <ol className="m-0 mt-10 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <li
              key={step.step}
              className="rounded-[var(--radius-lg)] border border-border bg-surface p-6"
            >
              <span className="text-xs font-medium text-[var(--brand-orange)]">
                {step.step}
              </span>
              <h3 className="mt-3 font-display text-xl font-medium text-text">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-text-muted">
                {step.description}
              </p>
              <p className="mt-4 text-xs font-medium text-text">
                Deliverable: {step.deliverable}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
