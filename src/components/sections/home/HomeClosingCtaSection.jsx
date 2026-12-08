"use client";

import { useRef } from "react";
import { ButtonLink, Container } from "@/components/common";
import { gsap, useGSAP } from "@/lib/gsap";

export function HomeClosingCtaSection() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-closing-dot]", {
          scale: 0.4,
          opacity: 0,
          duration: 0.6,
          ease: "back.out(1.7)",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="closing-cta-heading"
      className="section-padding"
    >
      <Container>
        <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-8 sm:p-12">
          <div className="max-w-2xl">
            {/* Coordinated orange dot moment 3: Closing CTA */}
            <div className="flex items-center gap-3">
              <span
                data-closing-dot
                aria-hidden="true"
                className="inline-block h-3.5 w-3.5 shrink-0 rounded-full bg-[var(--brand-orange)]"
              />
              <span className="text-xs font-medium uppercase tracking-wider text-text-muted">
                Start a conversation
              </span>
            </div>

            <h2
              id="closing-cta-heading"
              className="mt-4 font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text"
            >
              Tell us what you want to build.
            </h2>
            <p className="mt-4 text-base text-text-muted sm:text-lg">
              Share your idea or show us what you already have. We’ll discuss
              the scope and where to start.
            </p>
            <div className="mt-8">
              <ButtonLink href="/contact" variant="primary">
                Start a project
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
