"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/common";

export function WorkIndex({ projects, categories }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div className="space-y-8">
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2"
      >
        {categories.map((category) => {
          const isSelected = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActiveCategory(category)}
              className={`min-h-10 cursor-pointer rounded-[var(--radius-pill)] border px-4 py-2 text-sm font-medium transition-colors duration-[var(--duration-fast)] ${
                isSelected
                  ? "border-transparent bg-primary text-on-accent"
                  : "border-border bg-surface text-text-muted hover:text-text"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((project) => (
          <article
            key={project.slug}
            className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-border bg-surface p-6"
          >
            <div>
              <div className="mb-5 flex aspect-[16/10] items-center justify-center rounded-[var(--radius-sm)] border border-border bg-surface-raised text-sm text-text-muted">
                {project.name} visual
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="blue">{project.category}</Badge>
                <span className="text-xs text-text-muted">{project.role}</span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-medium text-text">
                <Link
                  href={`/work/${project.slug}`}
                  className="text-text no-underline hover:text-[var(--brand-light-blue)]"
                >
                  {project.name}
                </Link>
              </h3>
              <p className="mt-2 text-base text-text-muted">
                {project.summary}
              </p>
            </div>
            <div className="mt-6">
              <Link
                href={`/work/${project.slug}`}
                className="text-sm font-medium underline underline-offset-4"
              >
                View case study
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
