"use client";

import { useState } from "react";
import { ButtonLink, Container } from "@/components/common";
import { SERVICES } from "@/data/site";

export function HomeServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      aria-labelledby="services-heading"
      className="section-padding bg-bg text-text border-b border-border"
    >
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2
              id="services-heading"
              className="font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text"
            >
              What we build.
            </h2>
            <p className="mt-4 text-base text-text-muted sm:text-lg">
              A new website, a better online store, or a web app that makes your
              team’s work easier.
            </p>
          </div>
          <ButtonLink href="/services" variant="outline">
            Explore services
          </ButtonLink>
        </div>

        <div className="mt-12 divide-y divide-border border-y border-border">
          {SERVICES.map((service, index) => {
            const isActive = activeIndex === index;
            return (
              <div
                key={service.id}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setActiveIndex(index);
                  }
                }}
                className="group cursor-pointer py-8 outline-none transition-colors duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
              >
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center">
                  <div className="flex items-center gap-4 md:col-span-5">
                    <span
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 shrink-0 rounded-full transition-all duration-[var(--duration-base)] motion-reduce:transition-none ${
                        isActive
                          ? "scale-100 bg-[var(--brand-orange)] opacity-100"
                          : "scale-75 bg-border opacity-50"
                      }`}
                    />
                    <h3 className="font-display text-2xl font-medium text-text sm:text-3xl">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-base text-text-muted md:col-span-7">
                    {service.shortDescription}
                  </p>
                </div>

                {isActive ? (
                  <div className="mt-5 pl-7 md:grid md:grid-cols-12 md:pl-0">
                    <div className="flex flex-wrap items-center gap-2 md:col-span-7 md:col-start-6">
                      {service.deliverables.map((item) => (
                        <span
                          key={item}
                          className="rounded-[var(--radius-pill)] border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-text"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
