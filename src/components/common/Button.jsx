"use client";

import Link from "next/link";

const VARIANT_CLASSES = {
  primary:
    "bg-primary text-on-accent border border-transparent hover:bg-primary-hover active:brightness-95",
  secondary:
    "bg-surface-raised text-text border border-border hover:bg-[#173244] hover:border-[#39596d] active:brightness-95",
  outline:
    "bg-transparent text-text border border-[var(--brand-blue)] hover:bg-[rgba(2,151,222,0.14)] hover:border-[var(--brand-light-blue)] active:bg-[rgba(2,151,222,0.22)]",
  ghost:
    "bg-transparent text-text border border-transparent hover:bg-surface-raised active:bg-surface",
};

const SIZE_CLASSES = {
  sm: "min-h-10 px-4 py-2 text-sm gap-2",
  md: "min-h-12 px-6 py-3 text-base gap-2.5",
  lg: "min-h-14 px-8 py-3.5 text-base gap-3",
};

const ICON_ONLY_SIZE_CLASSES = {
  sm: "h-10 w-10 min-h-10 p-0",
  md: "h-12 w-12 min-h-12 p-0",
  lg: "h-14 w-14 min-h-14 p-0",
};

function LoadingSpinner() {
  return (
    <svg
      className="h-4 w-4 animate-spin motion-reduce:animate-none"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        className="opacity-90"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v3a5 5 0 00-5 5H4z"
      />
    </svg>
  );
}

function getButtonClasses({
  variant = "primary",
  size = "md",
  fullWidth = false,
  iconOnly = false,
  disabled = false,
  loading = false,
  className = "",
}) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;
  const sizeClass = iconOnly
    ? ICON_ONLY_SIZE_CLASSES[size] || ICON_ONLY_SIZE_CLASSES.md
    : SIZE_CLASSES[size] || SIZE_CLASSES.md;

  const stateClass =
    disabled || loading
      ? loading
        ? "cursor-wait opacity-90"
        : "cursor-not-allowed opacity-50 pointer-events-none"
      : "cursor-pointer active:scale-[0.98] motion-reduce:active:scale-100";

  return [
    "relative inline-flex items-center justify-center rounded-[var(--radius-pill)] font-sans font-medium leading-none whitespace-nowrap select-none",
    "transition-[background-color,border-color,color,transform,filter] duration-[var(--duration-fast)] ease-out motion-reduce:transition-none",
    "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus",
    fullWidth && !iconOnly ? "w-full" : "",
    variantClass,
    sizeClass,
    stateClass,
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

function ButtonContent({ leadingIcon, trailingIcon, children, loading }) {
  return (
    <>
      <span
        className={`inline-flex items-center justify-center gap-[inherit] ${
          loading ? "invisible" : ""
        }`.trim()}
        aria-hidden={loading ? true : undefined}
      >
        {leadingIcon ? (
          <span className="inline-flex shrink-0 items-center" aria-hidden="true">
            {leadingIcon}
          </span>
        ) : null}
        {children}
        {trailingIcon ? (
          <span className="inline-flex shrink-0 items-center" aria-hidden="true">
            {trailingIcon}
          </span>
        ) : null}
      </span>

      {loading ? (
        <span className="absolute inset-0 inline-flex items-center justify-center">
          <LoadingSpinner />
          <span className="sr-only">Loading</span>
        </span>
      ) : null}
    </>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  leadingIcon,
  trailingIcon,
  fullWidth = false,
  iconOnly = false,
  loading = false,
  disabled = false,
  className = "",
  onClick,
  children,
  ...props
}) {
  const isBlocked = disabled || loading;

  const handleClick = (event) => {
    if (isBlocked) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <button
      type={type}
      disabled={isBlocked}
      aria-busy={loading || undefined}
      onClick={handleClick}
      className={getButtonClasses({
        variant,
        size,
        fullWidth,
        iconOnly,
        disabled,
        loading,
        className,
      })}
      {...props}
    >
      <ButtonContent
        leadingIcon={leadingIcon}
        trailingIcon={trailingIcon}
        loading={loading}
      >
        {children}
      </ButtonContent>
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

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  leadingIcon,
  trailingIcon,
  fullWidth = false,
  iconOnly = false,
  disabled = false,
  className = "",
  children,
  onClick,
  ...props
}) {
  const classes = getButtonClasses({
    variant,
    size,
    fullWidth,
    iconOnly,
    disabled,
    loading: false,
    className,
  });

  const handleClick = (event) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  const content = (
    <ButtonContent
      leadingIcon={leadingIcon}
      trailingIcon={trailingIcon}
      loading={false}
    >
      {children}
    </ButtonContent>
  );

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
        {content}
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
      {content}
    </a>
  );
}
