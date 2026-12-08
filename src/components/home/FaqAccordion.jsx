export function FaqAccordion({ items }) {
  return (
    <div className="divide-y divide-border rounded-[var(--radius-lg)] border border-border bg-surface">
      {items.map((item) => (
        <details key={item.question} className="group p-6">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-medium text-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus">
            <span>{item.question}</span>
            <span
              className="shrink-0 font-sans text-sm text-text-muted transition-transform duration-[var(--duration-fast)] group-open:rotate-45 motion-reduce:transition-none"
              aria-hidden="true"
            >
              +
            </span>
          </summary>
          <p className="mt-3 max-w-2xl text-base text-text-muted">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
