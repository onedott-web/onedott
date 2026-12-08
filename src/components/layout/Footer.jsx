import Link from "next/link";
import { Container } from "@/components/common";
import { FooterWordmark } from "@/components/layout/FooterWordmark";
import { SITE_CONFIG } from "@/data/site";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const mainLinks = SITE_CONFIG.footerLinks.filter(
    (item) => item.href !== "/privacy-policy"
  );

  return (
    <footer className="border-t border-border bg-bg text-text">
      <Container className="pt-16 pb-5 sm:pt-24 sm:pb-6">
        {/* Top editorial row */}
        <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--brand-orange)]">
              Ready when you are
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.25rem,5vw,4.25rem)] font-medium leading-[1.02] tracking-[-0.03em] text-text">
              Let’s build something
              <br />
              from one dot.
            </h2>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center gap-3 rounded-[var(--radius-pill)] bg-[var(--brand-orange)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-on-accent no-underline transition-colors duration-[var(--duration-fast)] hover:bg-[var(--brand-light-orange)]"
              >
                <span>Start a project</span>
                <span aria-hidden="true" className="text-sm leading-none">
                  &rarr;
                </span>
              </Link>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex min-h-11 items-center gap-3 rounded-[var(--radius-pill)] border border-border bg-surface px-5 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-text no-underline transition-colors duration-[var(--duration-fast)] hover:border-[var(--brand-blue)] hover:text-[var(--brand-light-blue)]"
              >
                <span>Drop us an email</span>
                <span aria-hidden="true" className="text-sm leading-none">
                  @
                </span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <nav aria-label="Footer navigation">
              <p className="text-xs font-medium uppercase tracking-[0.1em] text-text-muted">
                Pages
              </p>
              <ul className="m-0 mt-4 flex list-none flex-col gap-2.5 p-0">
                {mainLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-base font-medium text-text no-underline transition-colors duration-[var(--duration-fast)] hover:text-[var(--brand-light-blue)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="text-xs font-medium uppercase tracking-[0.1em] text-text-muted">
                Studio
              </p>
              <ul className="m-0 mt-4 flex list-none flex-col gap-2.5 p-0">
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-base font-medium text-text no-underline transition-colors duration-[var(--duration-fast)] hover:text-[var(--brand-light-blue)]"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </li>
                <li className="text-sm text-text-muted">
                  Websites &middot; Stores &middot; Web Apps
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Full-width oversized wordmark (animated 'o' + 'nedott') */}
        <div className="mt-16 sm:mt-20">
          <FooterWordmark />
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6 text-xs text-text-muted sm:mt-10 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p>{SITE_CONFIG.tagline}</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="text-text-muted no-underline transition-colors duration-[var(--duration-fast)] hover:text-text"
            >
              Privacy Policy
            </Link>
            <a
              href="#top"
              className="text-text-muted no-underline transition-colors duration-[var(--duration-fast)] hover:text-text"
            >
              Back to top &uarr;
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
