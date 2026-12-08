"use client";

import { useRef } from "react";
import { Container } from "@/components/common";
import { PROCESS_STEPS } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";

export function HomeProcessSection() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            "[data-process-fill]",
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 70%",
                end: "bottom 65%",
                scrub: 0.4,
              },
            }
          );

          gsap.fromTo(
            "[data-process-dot]",
            { left: "0%" },
            {
              left: "100%",
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 70%",
                end: "bottom 65%",
                scrub: 0.4,
              },
            }
          );
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="section-padding bg-bg text-text border-b border-border"
    >
      <Container>
        <div className="max-w-2xl">
          <h2
            id="process-heading"
            className="font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text"
          >
            From first conversation to launch.
          </h2>
        </div>

        {/* Desktop horizontal scroll-linked progress line */}
        <div
          aria-hidden="true"
          className="relative mt-12 hidden h-px w-full bg-border lg:block"
        >
          <div
            data-process-fill
            className="h-full w-full origin-left bg-[var(--brand-blue)]"
          />
          <div
            data-process-dot
            className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--brand-orange)] shadow-[0_0_16px_rgba(252,115,77,0.5)]"
          />
        </div>

        {/* Ordered list: vertical timeline on mobile, 4-column grid on desktop */}
        <ol className="m-0 mt-10 grid list-none grid-cols-1 gap-6 border-l border-border pl-6 sm:grid-cols-2 sm:border-l-0 sm:pl-0 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <li
              key={item.step}
              className="relative flex flex-col justify-between rounded-[var(--radius-lg)] border border-border bg-surface p-6"
            >
              <div>
                <span
                  aria-hidden="true"
                  className="absolute -left-[1.95rem] top-7 h-2.5 w-2.5 rounded-full bg-[var(--brand-orange)] sm:hidden"
                />
                <span className="text-xs font-medium text-[var(--brand-orange)]">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-xl font-medium text-text">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-text-muted">
                  {item.description}
                </p>
              </div>
              <p className="mt-5 border-t border-border pt-3 text-xs font-medium text-text">
                Deliverable: {item.deliverable}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
