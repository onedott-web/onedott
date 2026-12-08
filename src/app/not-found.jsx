import { ButtonLink, Container } from "@/components/common";

export default function NotFound() {
  return (
    <main>
      <section className="section-padding">
        <Container>
          <div className="max-w-2xl">
            <div
              className="inline-flex items-center font-display text-[clamp(4.5rem,12vw,9rem)] font-medium leading-none tracking-[-0.04em] text-text"
              aria-hidden="true"
            >
              <span>4</span>
              <span className="relative inline-flex items-center justify-center">
                <span>0</span>
                <span className="absolute h-4 w-4 rounded-full bg-[var(--brand-orange)] sm:h-5 sm:w-5" />
              </span>
              <span>4</span>
            </div>

            <h1 className="mt-6 font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text">
              This page is missing.
            </h1>
            <p className="mt-4 text-base text-text-muted sm:text-lg">
              The link may have changed. Head back home or browse our work.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href="/" variant="primary">
                Back to home
              </ButtonLink>
              <ButtonLink href="/work" variant="secondary">
                View our work
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
