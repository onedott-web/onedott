import { Badge, ButtonLink, Container } from "@/components/common";
import { InteractiveButtonsDemo } from "./CommonPreviewDemos";

export const metadata = {
  title: "Common UI Preview | OneDott",
  description:
    "Internal design system and shared component preview for the OneDott website.",
  robots: {
    index: false,
    follow: false,
  },
};

const NAV_LINKS = [
  { href: "#colours", label: "Colours" },
  { href: "#typography", label: "Typography" },
  { href: "#buttons", label: "Buttons" },
  { href: "#badges", label: "Badges" },
];

const BRAND_SWATCHES = [
  { name: "Midnight Black", token: "--brand-midnight", hex: "#02070A" },
  { name: "Electric Blue", token: "--brand-blue", hex: "#0297DE" },
  { name: "Cantaloupe Orange", token: "--brand-orange", hex: "#FC734D" },
];

const SUPPORTING_SWATCHES = [
  { name: "Deep Navy", token: "--color-surface", hex: "#08151E" },
  { name: "Slate Navy", token: "--color-surface-raised", hex: "#102431" },
  { name: "Slate Border", token: "--color-border", hex: "#253C4B" },
  { name: "Cool White", token: "--color-text", hex: "#F4F8FC" },
  { name: "Blue Grey", token: "--color-text-muted", hex: "#A0B3C2" },
  { name: "Light Blue", token: "--color-link", hex: "#4CC0F5" },
  { name: "Light Blue Hover", token: "--color-link-hover", hex: "#8DDCFF" },
  { name: "Light Orange", token: "--color-primary-hover", hex: "#FF916F" },
];

export default function CommonPreviewPage() {
  return (
    <main id="top" className="min-h-screen bg-bg text-text">
      {/* Header & In-page Jump Links */}
      <header className="border-b border-border bg-surface/60">
        <Container className="py-10 sm:py-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Badge variant="orange">Internal Design Preview</Badge>
            <ButtonLink href="/" variant="ghost" size="sm">
              Back to home
            </ButtonLink>
          </div>

          <div className="mt-6 max-w-3xl">
            <h1 className="font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text">
              OneDott Common UI
            </h1>
            <p className="mt-4 text-base text-text-muted sm:text-lg">
              Shared palette, typography scale, buttons, and badges built on
              globals.css tokens.
            </p>
          </div>

          <nav
            aria-label="Preview sections"
            className="mt-8 flex flex-wrap gap-2"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-10 items-center rounded-[var(--radius-pill)] border border-border bg-surface-raised px-4 py-2 text-sm font-medium text-text no-underline transition-[border-color,background-color,color] duration-[var(--duration-fast)] ease-out hover:border-[var(--brand-blue)] hover:text-[var(--brand-light-blue)] motion-reduce:transition-none"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </Container>
      </header>

      {/* 1. Colours */}
      <section id="colours" className="section-padding border-b border-border">
        <Container>
          <div className="max-w-3xl">
            <h2 className="font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text">
              Colours
            </h2>
            <p className="mt-4 text-base text-text-muted sm:text-lg">
              Brand accents and supporting dark surfaces defined in globals.css.
            </p>
          </div>

          <div className="mt-10 space-y-8">
            <div>
              <h3 className="font-display text-xl font-medium text-text">
                Brand Palette
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {BRAND_SWATCHES.map((swatch) => (
                  <div
                    key={swatch.token}
                    className="rounded-[var(--radius-lg)] border border-border bg-surface p-5 sm:p-6"
                  >
                    <div
                      className="h-20 w-full rounded-[var(--radius-sm)] border border-border"
                      style={{ backgroundColor: swatch.hex }}
                      aria-hidden="true"
                    />
                    <div className="mt-4 flex items-baseline justify-between gap-2">
                      <span className="font-medium text-text">
                        {swatch.name}
                      </span>
                      <code className="text-xs text-text-muted">
                        {swatch.hex}
                      </code>
                    </div>
                    <p className="mt-1 text-xs text-text-muted">
                      <code>{swatch.token}</code>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl font-medium text-text">
                Supporting Surfaces &amp; Text
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {SUPPORTING_SWATCHES.map((swatch) => (
                  <div
                    key={swatch.token}
                    className="rounded-[var(--radius-lg)] border border-border bg-surface p-4 sm:p-5"
                  >
                    <div
                      className="h-14 w-full rounded-[var(--radius-sm)] border border-border"
                      style={{ backgroundColor: swatch.hex }}
                      aria-hidden="true"
                    />
                    <div className="mt-3 flex items-baseline justify-between gap-2">
                      <span className="text-sm font-medium text-text">
                        {swatch.name}
                      </span>
                      <code className="text-xs text-text-muted">
                        {swatch.hex}
                      </code>
                    </div>
                    <p className="mt-1 text-xs text-text-muted">
                      <code>{swatch.token}</code>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Typography */}
      <section
        id="typography"
        className="section-padding border-b border-border"
      >
        <Container>
          <div className="max-w-3xl">
            <h2 className="font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text">
              Typography
            </h2>
            <p className="mt-4 text-base text-text-muted sm:text-lg">
              TRT Groza Medium (500) for display headings paired with Geist (400
              / 500) for body copy and UI controls.
            </p>
          </div>

          <div className="mt-10 space-y-6">
            <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                <span className="text-sm font-medium text-text">
                  Hero Heading — TRT Groza Medium
                </span>
                <code className="text-xs text-text-muted">
                  --text-hero: clamp(3rem, 8vw, 8rem)
                </code>
              </div>
              <p className="mt-6 font-display text-[length:var(--text-hero)] font-medium leading-[1.02] tracking-[-0.03em] text-text">
                Build what matters.
              </p>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                <span className="text-sm font-medium text-text">
                  Section Heading — TRT Groza Medium
                </span>
                <code className="text-xs text-text-muted">
                  --text-section: clamp(2rem, 5vw, 4.5rem)
                </code>
              </div>
              <p className="mt-6 font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text">
                Engineered for clarity and speed.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-6 sm:p-8">
                <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
                  <span className="text-sm font-medium text-text">
                    Body Copy — Geist 400
                  </span>
                  <code className="text-xs text-text-muted">
                    1rem / 1.6 line-height
                  </code>
                </div>
                <p className="mt-4 text-base leading-[var(--leading-body)] text-text">
                  OneDott designs and ships digital products with sharp visual
                  hierarchy, accessible contrast, and purposeful motion.
                </p>
                <p className="mt-3 text-base leading-[var(--leading-body)] text-text-muted">
                  Secondary copy uses Blue Grey (#A0B3C2) to keep supporting
                  details legible without competing with primary headlines.
                </p>
              </div>

              <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-6 sm:p-8">
                <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
                  <span className="text-sm font-medium text-text">
                    UI Labels &amp; Links — Geist 500
                  </span>
                  <code className="text-xs text-text-muted">--font-body</code>
                </div>
                <div className="mt-4 space-y-3">
                  <p className="text-sm font-medium text-text">
                    Form label / Navigation item / Button label
                  </p>
                  <p className="text-sm">
                    <a
                      href="#buttons"
                      className="font-medium underline underline-offset-4"
                    >
                      Interactive link in Light Blue (#4CC0F5)
                    </a>
                  </p>
                  <p className="text-xs text-text-muted">
                    Caption &amp; metadata token text
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Buttons */}
      <section id="buttons" className="section-padding border-b border-border">
        <Container>
          <div className="max-w-3xl">
            <h2 className="font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text">
              Buttons
            </h2>
            <p className="mt-4 text-base text-text-muted sm:text-lg">
              Shared button variants and expanding arrow pill buttons across
              Midnight Black and Deep Navy surfaces.
            </p>
          </div>

          <div className="mt-10">
            <InteractiveButtonsDemo />
          </div>
        </Container>
      </section>

      {/* 4. Badges */}
      <section id="badges" className="section-padding">
        <Container>
          <div className="max-w-3xl">
            <h2 className="font-display text-[length:var(--text-section)] font-medium leading-[1.08] tracking-[-0.025em] text-text">
              Badges
            </h2>
            <p className="mt-4 text-base text-text-muted sm:text-lg">
              Neutral, blue, and orange category badges.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Badge variant="neutral">Product Strategy</Badge>
            <Badge variant="blue">Web Engineering</Badge>
            <Badge variant="orange">Featured Case Study</Badge>
          </div>
        </Container>
      </section>
    </main>
  );
}
