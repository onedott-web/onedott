import { Container } from "@/components/common";

export function AboutStorySection() {
  return (
    <section
      aria-labelledby="studio-story-heading"
      className="section-padding border-b border-border"
    >
      <Container>
        <div className="max-w-3xl">
          <h2
            id="studio-story-heading"
            className="font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text"
          >
            Why OneDott exists.
          </h2>
          <p className="mt-5 text-base text-text-muted sm:text-lg">
            We bring design and development into the same conversation so
            decisions about the interface, content, and code work together from
            the start.
          </p>
        </div>
      </Container>
    </section>
  );
}
