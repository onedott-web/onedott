"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Badge, ButtonLink, Container } from "@/components/common";
import { PROJECTS } from "@/data/projects";
import { gsap, useGSAP } from "@/lib/gsap";
import styles from "./HomeHeroWorkStage.module.css";

const selectedProjects = PROJECTS.slice(0, 3);

export function HomeHeroWorkStage() {
  const stageRef = useRef(null);
  const heroRef = useRef(null);
  const workRef = useRef(null);
  const heroDotRef = useRef(null);
  const workDotTargetRef = useRef(null);
  const travellingDotRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = selectedProjects[activeIndex] || selectedProjects[0];

  useEffect(() => {
    const cards = stageRef.current?.querySelectorAll("[data-project-visual]");
    if (!cards?.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActiveIndex(Number(entry.target.dataset.projectVisual));
        }
      }
    }, { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 });

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-hero-text]", {
        y: 17,
        opacity: 0.55,
        duration: 0.65,
        stagger: 0.085,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.to("[data-hero-light]", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const stage = stageRef.current;
      const startDot = heroDotRef.current;
      const endDot = workDotTargetRef.current;
      const travellingDot = travellingDotRef.current;

      const position = (element, axis) => {
        const bounds = element.getBoundingClientRect();
        const stageBounds = stage.getBoundingClientRect();
        return axis === "x"
          ? bounds.left + bounds.width / 2 - stageBounds.left
          : bounds.top + bounds.height / 2 - stageBounds.top;
      };

      gsap.set([startDot, endDot], { autoAlpha: 0 });
      gsap.set(travellingDot, { autoAlpha: 1, xPercent: -50, yPercent: -50 });

      const handoff = gsap.timeline({
        scrollTrigger: {
          trigger: workRef.current,
          start: "top 92%",
          end: "top 52%",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      handoff.fromTo(travellingDot, {
        x: () => position(startDot, "x"),
        y: () => position(startDot, "y"),
        scale: 1,
      }, {
        x: () => position(endDot, "x"),
        y: () => position(endDot, "y"),
        scale: 0.78,
        duration: 1,
        ease: "power1.inOut",
      });
      handoff.set(endDot, { autoAlpha: 1 });
      handoff.set(travellingDot, { autoAlpha: 0 }, "<");
    });

    return () => media.revert();
  }, { scope: stageRef });

  return (
    <div ref={stageRef} className={styles.stage}>
      <span aria-hidden="true" ref={travellingDotRef} className={styles.travellingDot} />

      <section ref={heroRef} aria-labelledby="hero-heading" className={styles.heroShell}>
        <div className={styles.hero}>
          <div aria-hidden="true" data-hero-light className={styles.lighting}>
            <div className={styles.columns} />
            <div className={styles.horizon} />
          </div>

          <div className={styles.content}>
            <h1 id="hero-heading" data-hero-text className={styles.title}>
              We design and
              <br className={styles.desktopBreak} />{" "}
              <span>build for the web.</span>
            </h1>
            <p data-hero-text className={styles.description}>
              OneDott creates websites, online stores, and web applications
              tailored to how your business works.
            </p>
            <div data-hero-text className={styles.actions}>
              <ButtonLink href="/contact" variant="primary">
                Start a project
              </ButtonLink>
              <ButtonLink href="/work" variant="secondary">
                View our work
              </ButtonLink>
            </div>
          </div>

          <span aria-hidden="true" ref={heroDotRef} className={styles.heroDot} />
        </div>
      </section>

      {/* 2. SELECTED WORK — Cool White */}
      <section
        ref={workRef}
        data-work-section
        aria-labelledby="work-heading"
        className="surface-light section-padding relative z-10 border-b border-border"
      >
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3.5">
                <span
                  ref={workDotTargetRef}
                  aria-hidden="true"
                  className={styles.workDot}
                />
                <h2
                  id="work-heading"
                  className="font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text"
                >
                  Selected work.
                </h2>
              </div>
              <p className="mt-4 text-base text-text-muted sm:text-lg">
                Explore the thinking, design, and development behind each
                project.
              </p>
            </div>

            <Link
              href="/work"
              className="inline-flex min-h-12 items-center rounded-[var(--radius-pill)] border border-[var(--brand-blue)] px-6 py-3 text-base font-medium text-[#02070A] no-underline transition-colors duration-[var(--duration-fast)] hover:bg-[rgba(2,151,222,0.1)]"
            >
              See all work
            </Link>
          </div>

          {activeProject && (
            <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
              {/* Sticky caption on wide desktop */}
              <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
                <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-8">
                  <div className="flex items-center justify-between gap-3">
                    <Badge variant="blue">{activeProject.category}</Badge>
                    <span className="text-xs font-medium text-text-muted">
                      0{activeIndex + 1} / 0{selectedProjects.length}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-3xl font-medium text-text">
                    {activeProject.name}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[var(--color-link)]">
                    {activeProject.role}
                  </p>
                  <p className="mt-4 text-base text-text-muted">
                    {activeProject.summary}
                  </p>
                  <div className="mt-6">
                    <Link
                      href={`/work/${activeProject.slug}`}
                      className="inline-flex min-h-11 items-center rounded-[var(--radius-pill)] bg-[#02070A] px-6 py-2.5 text-sm font-medium text-[#F4F8FC] no-underline transition-opacity duration-[var(--duration-fast)] hover:opacity-90"
                    >
                      View case study
                    </Link>
                  </div>
                </div>
              </div>

              {/* Project visuals (full-width on right column, full self-contained cards on mobile) */}
              <div className="space-y-10 lg:col-span-7">
                {selectedProjects.map((project, idx) => (
                  <article
                    key={project.slug}
                    data-project-visual={idx}
                    className="rounded-[var(--radius-lg)] border border-border bg-surface p-5 sm:p-6"
                  >
                    <div className="flex aspect-[16/10] items-center justify-center rounded-[var(--radius-md)] border border-border bg-surface-raised text-sm text-text-muted">
                      {project.name} project screenshot (pending approval)
                    </div>

                    {/* Mobile / tablet caption */}
                    <div className="mt-5 lg:hidden">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge variant="blue">{project.category}</Badge>
                        <span className="text-xs text-text-muted">
                          {project.role}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-medium text-text">
                        <Link
                          href={`/work/${project.slug}`}
                          className="text-text no-underline hover:text-[var(--color-link)]"
                        >
                          {project.name}
                        </Link>
                      </h3>
                      <p className="mt-2 text-base text-text-muted">
                        {project.summary}
                      </p>
                      <div className="mt-4">
                        <Link
                          href={`/work/${project.slug}`}
                          className="text-sm font-medium text-[var(--color-link)] underline underline-offset-4"
                        >
                          View case study
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
