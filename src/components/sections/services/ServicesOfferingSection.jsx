import { Container } from "@/components/common";

export function ServicesOfferingSection({ service }) {
  return (
    <section
      id={service.id}
      aria-labelledby={`${service.id}-heading`}
      className="section-padding border-b border-border"
    >
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[var(--brand-light-blue)]">
              {service.title}
            </p>
            <h2
              id={`${service.id}-heading`}
              className="mt-3 font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text"
            >
              {service.headline}
            </h2>
            <p className="mt-5 text-base text-text-muted sm:text-lg">
              {service.description}
            </p>
          </div>
          <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-6 lg:col-span-5">
            <h3 className="font-display text-xl font-medium text-text">
              Typical deliverables
            </h3>
            <ul className="mt-4 space-y-2.5 pl-5 text-base text-text-muted">
              {service.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
