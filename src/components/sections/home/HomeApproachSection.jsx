"use client";

import { useRef } from "react";
import Link from "next/link";
import { Container } from "@/components/common";
import { gsap, useGSAP } from "@/lib/gsap";

export function HomeApproachSection() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-approach-reveal]", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power2.out",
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
      aria-labelledby="approach-heading"
      className="surface-light section-padding border-b border-border"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2
              id="approach-heading"
              data-approach-reveal
              className="font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text"
            >
              Good design starts with how people use it.
            </h2>
            <p
              data-approach-reveal
              className="mt-5 text-base text-text-muted sm:text-lg"
            >
              We plan the pages, flows, and content around what your visitors
              need to do. Then we bring the experience to life with typography,
              colour, and motion.
            </p>
            <div data-approach-reveal className="mt-8">
              <Link
                href="/about"
                className="inline-flex min-h-12 items-center rounded-[var(--radius-pill)] bg-[#02070A] px-6 py-3 text-base font-medium text-[#F4F8FC] no-underline transition-opacity duration-[var(--duration-fast)] hover:opacity-90"
              >
                About OneDott
              </Link>
            </div>
          </div>

          <div data-approach-reveal className="lg:col-span-6">
            <div className="flex aspect-[16/10] items-center justify-center rounded-[var(--radius-lg)] border border-border bg-surface p-6 text-center text-sm text-text-muted">
              Approved project interface example (pending screenshot approval)
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
