"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { OneDottLogo } from "@/components/layout/OneDottLogo";
import { SITE_CONFIG } from "@/data/site";
import styles from "./Navbar.module.css";

function DiagonalArrow() {
  return (
    <svg
      className={styles.ctaArrow}
      width="13"
      height="13"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.5 10.5L10.5 3.5M10.5 3.5H5M10.5 3.5V9"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HamburgerIcon({ open }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {open ? (
        <>
          <path d="M6 6l12 12" />
          <path d="M18 6L6 18" />
        </>
      ) : (
        <>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </>
      )}
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [openForPathname, setOpenForPathname] = useState(null);
  const menuOpen = openForPathname === pathname;
  const [hoveredHref, setHoveredHref] = useState(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });

  const toggleRef = useRef(null);
  const navWrapRef = useRef(null);
  const linkRefs = useRef({});

  const isActive = useCallback(
    (href) => (href === "/" ? pathname === "/" : pathname?.startsWith(href)),
    [pathname]
  );

  const activeHref =
    SITE_CONFIG.navLinks.find((item) => isActive(item.href))?.href || null;

  const targetHref = hoveredHref || activeHref;

  const updateIndicator = useCallback((href) => {
    const container = navWrapRef.current;
    const linkEl = href ? linkRefs.current[href] : null;
    if (!container || !linkEl) {
      setIndicator((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }

    const containerRect = container.getBoundingClientRect();
    const linkRect = linkEl.getBoundingClientRect();
    setIndicator({
      left: linkRect.left - containerRect.left,
      width: linkRect.width,
      visible: true,
    });
  }, []);

  useEffect(() => {
    updateIndicator(targetHref);
  }, [targetHref, updateIndicator]);

  useEffect(() => {
    const handleResize = () => updateIndicator(targetHref);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [targetHref, updateIndicator]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpenForPathname(null);
        toggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className={styles.navRoot}>
      {/* SVG Goo Filter Definition */}
      <svg className={styles.gooFilterSvg} aria-hidden="true">
        <defs>
          <filter id="onedott-nav-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* Desktop 3-Part Liquid Gooey Navbar */}
      <div className={styles.desktopBar}>
        {/* Background Layer: Gooey Metaball Filter Applied Here Only */}
        <div aria-hidden="true" className={styles.gooLayer}>
          <div className={styles.gooLogoPill}>
            <OneDottLogo variant="on-dark" alt="" className="h-9 w-auto opacity-0" />
          </div>
          <div className={styles.gooBridge} />

          <div className={styles.gooPill}>
            <div className={styles.gooMirrorLinks}>
              {SITE_CONFIG.navLinks.map((item, idx) => {
                const active = isActive(item.href);
                return (
                  <span key={item.href} className="inline-flex items-center">
                    {idx > 0 ? <span className={styles.gooMirrorDivider} /> : null}
                    <span className={styles.gooMirrorLink}>
                      {active ? <span className="h-[0.35rem] w-[0.35rem]" /> : null}
                      <span>{item.label}</span>
                    </span>
                  </span>
                );
              })}
            </div>
          </div>

          <div className={styles.gooBridge} />

          <div className={styles.gooPill}>
            <div className={styles.gooMirrorCta}>
              <span className="h-7 w-7" />
              <span>{SITE_CONFIG.ctaLink.label}</span>
            </div>
          </div>
        </div>

        {/* Foreground Layer: Sharp Content, Inset Outlines & Dividers */}
        <div className={styles.foregroundLayer}>
          <Link
            href="/"
            aria-label="OneDott home"
            className={styles.logoPod}
            onClick={() => setOpenForPathname(null)}
          >
            <OneDottLogo variant="on-dark" alt="" priority className="h-9 w-auto" />
          </Link>

          <div aria-hidden="true" className={styles.bridgeSpacer} />

          <div className={styles.centrePillWrap}>
            <nav
              ref={navWrapRef}
              aria-label="Primary"
              className={styles.centrePillInner}
              onMouseLeave={() => setHoveredHref(null)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setHoveredHref(null);
                }
              }}
            >
              <span
                aria-hidden="true"
                className={styles.slidingHighlight}
                style={{
                  width: `${indicator.width}px`,
                  transform: `translateX(${indicator.left}px)`,
                  opacity: indicator.visible ? 1 : 0,
                }}
              />

              {SITE_CONFIG.navLinks.map((item) => {
                const active = isActive(item.href);
                const highlighted = targetHref === item.href;
                return (
                  <span key={item.href} className={styles.navItem}>
                    <Link
                      ref={(el) => {
                        linkRefs.current[item.href] = el;
                      }}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onMouseEnter={() => setHoveredHref(item.href)}
                      onFocus={() => setHoveredHref(item.href)}
                      className={`${styles.navLink} ${
                        active ? styles.navLinkActive : ""
                      } ${highlighted ? styles.navLinkHighlighted : ""}`}
                    >
                      {active ? (
                        <span aria-hidden="true" className={styles.activeMarker} />
                      ) : null}
                      <span>{item.label}</span>
                    </Link>
                  </span>
                );
              })}
            </nav>
          </div>

          <div aria-hidden="true" className={styles.bridgeSpacer} />

          <Link
            href={SITE_CONFIG.ctaLink.href}
            className={styles.ctaPillWrap}
            onClick={() => setOpenForPathname(null)}
          >
            <span className={styles.ctaPillInner}>
              <span aria-hidden="true" className={styles.ctaDotTrack}>
                <span className={styles.ctaDot} />
                <DiagonalArrow />
              </span>
              <span>{SITE_CONFIG.ctaLink.label}</span>
            </span>
          </Link>
        </div>
      </div>

      {/* Mobile Compact Bar (Logo + Hamburger) */}
      <div className={styles.mobileBar}>
        <div aria-hidden="true" className={styles.mobileGooLayer}>
          <div className={styles.mobileGooLogoPill}>
            <OneDottLogo variant="on-dark" alt="" className="h-7 w-auto opacity-0" />
          </div>
          <div className={styles.mobileGooCircle} />
        </div>

        <Link
          href="/"
          aria-label="OneDott home"
          className={styles.mobileLogoPod}
          onClick={() => setOpenForPathname(null)}
        >
          <OneDottLogo variant="on-dark" alt="" className="h-7 w-auto" />
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className={styles.mobileMenuBtn}
          aria-expanded={menuOpen}
          aria-controls="mobile-primary-nav"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() =>
            setOpenForPathname((prev) => (prev === pathname ? null : pathname))
          }
        >
          <HamburgerIcon open={menuOpen} />
        </button>
      </div>

      {/* Mobile Dropdown Panel */}
      {menuOpen ? (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile primary"
          className={styles.mobilePanel}
        >
          <div className={styles.mobilePanelInner}>
            <ul className={styles.mobileNavList}>
              {SITE_CONFIG.navLinks.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpenForPathname(null)}
                      className={`${styles.mobileNavLink} ${
                        active ? styles.mobileNavLinkActive : ""
                      }`}
                    >
                      <span>{item.label}</span>
                      {active ? (
                        <span aria-hidden="true" className={styles.activeMarker} />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className={styles.mobileCtaRow}>
              <Link
                href={SITE_CONFIG.ctaLink.href}
                onClick={() => setOpenForPathname(null)}
                className={styles.mobileCtaLink}
              >
                <span>{SITE_CONFIG.ctaLink.label}</span>
                <DiagonalArrow />
              </Link>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
