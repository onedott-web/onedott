/*
 * From Uiverse.io by cssbuttons-io - https://uiverse.io/cssbuttons-io/massive-mayfly-74
 * MIT License, Copyright (c) cssbuttons-io (cssbuttons.io)
 */
"use client";

import Link from "next/link";
import styles from "./ExpandButton.module.css";

const VARIANT_CLASS = {
  primary: styles.variantPrimary,
  blue: styles.variantBlue,
  navy: styles.variantNavy,
  light: styles.variantLight,
};

const SIZE_CLASS = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
};

function getExpandButtonClasses({
  variant = "primary",
  size = "md",
  disabled = false,
  className = "",
}) {
  return [
    styles.expandBtn,
    VARIANT_CLASS[variant] || VARIANT_CLASS.primary,
    SIZE_CLASS[size] || SIZE_CLASS.md,
    disabled ? styles.disabled : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

function ExpandButtonInner({ children }) {
  return (
    <>
      <span className={styles.circle} aria-hidden="true">
        <span className={`${styles.icon} ${styles.arrow}`} />
      </span>
      <span className={styles.buttonText}>{children}</span>
    </>
  );
}

export function ExpandButton({
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
  className = "",
  onClick,
  children,
  ...props
}) {
  const handleClick = (event) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={handleClick}
      className={getExpandButtonClasses({ variant, size, disabled, className })}
      {...props}
    >
      <ExpandButtonInner>{children}</ExpandButtonInner>
    </button>
  );
}

function isInternalPageRoute(href) {
  return (
    typeof href === "string" &&
    href.startsWith("/") &&
    !href.startsWith("//")
  );
}

export function ExpandButtonLink({
  href,
  variant = "primary",
  size = "md",
  disabled = false,
  className = "",
  onClick,
  children,
  ...props
}) {
  const classes = getExpandButtonClasses({ variant, size, disabled, className });

  const handleClick = (event) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  if (isInternalPageRoute(href)) {
    return (
      <Link
        href={href}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        onClick={handleClick}
        className={classes}
        {...props}
      >
        <ExpandButtonInner>{children}</ExpandButtonInner>
      </Link>
    );
  }

  return (
    <a
      href={href}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : undefined}
      onClick={handleClick}
      className={classes}
      {...props}
    >
      <ExpandButtonInner>{children}</ExpandButtonInner>
    </a>
  );
}
