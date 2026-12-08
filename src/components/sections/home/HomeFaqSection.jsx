import { Container } from "@/components/common";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { HOME_FAQS } from "@/data/site";

export function HomeFaqSection() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="surface-light section-padding border-b border-border"
    >
      <Container>
        <div className="max-w-2xl">
          <h2
            id="faq-heading"
            className="font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text"
          >
            Before we get started.
          </h2>
        </div>

        <div className="mt-10 max-w-3xl">
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </Container>
    </section>
  );
}
