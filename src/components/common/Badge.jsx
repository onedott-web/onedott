const VARIANT_CLASSES = {
  neutral: "bg-surface-raised text-text border border-border",
  blue: "bg-[rgba(2,151,222,0.14)] text-[var(--brand-light-blue)] border border-[rgba(2,151,222,0.38)]",
  orange:
    "bg-[rgba(252,115,77,0.14)] text-[var(--brand-light-orange)] border border-[rgba(252,115,77,0.4)]",
};

export function Badge({
  variant = "neutral",
  className = "",
  children,
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.neutral;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] px-3 py-1 text-xs font-medium tracking-wide leading-none ${variantClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
}
