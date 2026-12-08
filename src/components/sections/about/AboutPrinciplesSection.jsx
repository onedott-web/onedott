import { Container } from "@/components/common";

const PRINCIPLES = [
  {
    title: "Start with the user.",
    description: "Identify what visitors need to do.",
  },
  {
    title: "Give motion a purpose.",
    description: "Use it to direct attention and explain interactions.",
  },
  {
    title: "Build for handover.",
    description: "Agree on how the site will be maintained after launch.",
  },
];

export function AboutPrinciplesSection() {
  return (
    <section
      aria-labelledby="principles-heading"
      className="section-padding border-b border-border"
    >
      <Container>
        <h2
          id="principles-heading"
          className="font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text"
        >
          How we think
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PRINCIPLES.map((item) => (
            <div
              key={item.title}
              className="rounded-[var(--radius-lg)] border border-border bg-surface p-6"
            >
              <h3 className="font-display text-2xl font-medium text-text">
                {item.title}
              </h3>
              <p className="mt-3 text-base text-text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
