"use client";

import { useState } from "react";
import {
  Badge,
  Button,
  ButtonLink,
  ExpandButton,
  ExpandButtonLink,
} from "@/components/common";

function ArrowRightIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.333 8h9.334m0 0L8.667 4m4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 1.75 9.65 6.35 14.25 8 9.65 9.65 8 14.25 6.35 9.65 1.75 8 6.35 6.35 8 1.75Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M9 3.75v10.5M3.75 9h10.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function InteractiveButtonsDemo() {
  const [isLoading, setIsLoading] = useState(false);
  const [actionCount, setActionCount] = useState(0);
  const [lastAction, setLastAction] = useState(
    "Click any action button to test."
  );

  const handleLoadingTest = () => {
    if (isLoading) return;
    setIsLoading(true);
    setActionCount((prev) => prev + 1);
    setLastAction("Submitting preview request… repeated clicks are blocked.");
    setTimeout(() => {
      setIsLoading(false);
      setLastAction("Preview request completed cleanly.");
    }, 1500);
  };

  const handleVariantClick = (label) => {
    setActionCount((prev) => prev + 1);
    setLastAction(`Triggered "${label}" action.`);
  };

  return (
    <div className="space-y-8">
      {/* Variant comparison at default (md / 48px) size on Midnight Black */}
      <div className="rounded-[var(--radius-lg)] border border-border bg-bg p-6 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-text">
              Variants on Midnight Black (
              <code className="text-text-muted">#02070A</code>)
            </p>
            <p className="mt-1 text-sm text-text-muted">
              All four variants at default medium size (48px minimum height).
            </p>
          </div>
          <Badge variant="neutral">Interactions: {actionCount}</Badge>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Button
            variant="primary"
            onClick={() => handleVariantClick("Start a project")}
          >
            Start a project
          </Button>
          <Button
            variant="secondary"
            onClick={() => handleVariantClick("View our work")}
          >
            View our work
          </Button>
          <Button
            variant="outline"
            onClick={() => handleVariantClick("Explore services")}
          >
            Explore services
          </Button>
          <Button
            variant="ghost"
            onClick={() => handleVariantClick("Learn more")}
          >
            Learn more
          </Button>
        </div>

        <p
          aria-live="polite"
          className="mt-4 text-sm text-[var(--brand-light-blue)]"
        >
          {lastAction}
        </p>
      </div>

      {/* Contrast check on Deep Navy surface */}
      <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-6 sm:p-8">
        <div className="mb-5">
          <p className="text-sm font-medium text-text">
            Variants on Deep Navy (
            <code className="text-text-muted">#08151E</code>)
          </p>
          <p className="mt-1 text-sm text-text-muted">
            Side-by-side contrast check on Deep Navy, using real navigation
            links.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <ButtonLink
            href="#badges"
            variant="primary"
            trailingIcon={<ArrowRightIcon />}
          >
            Start a project
          </ButtonLink>
          <ButtonLink href="#typography" variant="secondary">
            View our work
          </ButtonLink>
          <ButtonLink href="#colours" variant="outline">
            Explore services
          </ButtonLink>
          <ButtonLink href="/" variant="ghost">
            Learn more
          </ButtonLink>
        </div>
      </div>

      {/* Sizes, Icons, Icon-only, Disabled & Loading */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-6 sm:p-8">
          <h3 className="font-display text-xl font-medium text-text">
            Sizes &amp; Icons
          </h3>
          <p className="mt-1 text-sm text-text-muted">
            Small (40px), Medium (48px), and Large (56px) with optional leading,
            trailing, and icon-only controls.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Button size="sm" variant="primary" leadingIcon={<SparkIcon />}>
              Small
            </Button>
            <Button
              size="md"
              variant="primary"
              trailingIcon={<ArrowRightIcon />}
            >
              Medium
            </Button>
            <Button
              size="lg"
              variant="primary"
              trailingIcon={<ArrowRightIcon />}
            >
              Large
            </Button>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Button
              size="sm"
              variant="secondary"
              iconOnly
              aria-label="Add small item"
              onClick={() => handleVariantClick("Icon only (sm)")}
            >
              <PlusIcon />
            </Button>
            <Button
              size="md"
              variant="outline"
              iconOnly
              aria-label="Add medium item"
              onClick={() => handleVariantClick("Icon only (md)")}
            >
              <PlusIcon />
            </Button>
            <Button
              size="lg"
              variant="ghost"
              iconOnly
              aria-label="Add large item"
              onClick={() => handleVariantClick("Icon only (lg)")}
            >
              <PlusIcon />
            </Button>
          </div>
        </div>

        <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-6 sm:p-8">
          <h3 className="font-display text-xl font-medium text-text">
            States &amp; Full Width
          </h3>
          <p className="mt-1 text-sm text-text-muted">
            Loading keeps button width stable and blocks repeated clicks.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Button
              variant="primary"
              loading={isLoading}
              onClick={handleLoadingTest}
              trailingIcon={<ArrowRightIcon />}
            >
              Test loading state
            </Button>
            <Button variant="secondary" disabled>
              Disabled secondary
            </Button>
            <Button variant="outline" disabled>
              Disabled outline
            </Button>
          </div>

          <div className="mt-5">
            <Button
              variant="outline"
              fullWidth
              trailingIcon={<ArrowRightIcon />}
              onClick={() => handleVariantClick("Full-width action")}
            >
              Full-width action button
            </Button>
          </div>
        </div>
      </div>

      {/* Expanding Arrow Pill Button (Uiverse.io massive-mayfly-74) & Variants */}
      <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-6 sm:p-8">
        <div className="mb-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-xl font-medium text-text">
              Expanding Arrow Pill Button &amp; Variants
            </h3>
            <Badge variant="orange">Interactive Hover / Focus</Badge>
          </div>
          <p className="mt-1 text-sm text-text-muted">
            Circle-to-pill expanding arrow button adapted from Uiverse.io with
            OneDott brand variants (Primary Orange, Electric Blue, Slate Navy,
            and Cool White) plus sm/md/lg sizes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <ExpandButton
            variant="primary"
            onClick={() => handleVariantClick("Expand Primary")}
          >
            Learn More
          </ExpandButton>
          <ExpandButton
            variant="blue"
            onClick={() => handleVariantClick("Expand Blue")}
          >
            Explore Services
          </ExpandButton>
          <ExpandButton
            variant="navy"
            onClick={() => handleVariantClick("Expand Navy")}
          >
            View Our Work
          </ExpandButton>
          <ExpandButton
            variant="light"
            onClick={() => handleVariantClick("Expand Light")}
          >
            Start a Project
          </ExpandButton>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-border pt-6">
          <ExpandButtonLink href="#badges" variant="primary" size="sm">
            Small Link
          </ExpandButtonLink>
          <ExpandButtonLink href="#typography" variant="blue" size="md">
            Medium Link
          </ExpandButtonLink>
          <ExpandButtonLink href="#colours" variant="light" size="lg">
            Large Link
          </ExpandButtonLink>
          <ExpandButton variant="primary" disabled>
            Disabled
          </ExpandButton>
        </div>
      </div>
    </div>
  );
}
