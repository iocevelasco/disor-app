export function Arrow({ className = "", direction = "up-right" }: { className?: string; direction?: "up-right" | "down-right" | "left" | "right" }) {
  const rotate = { "up-right": "", "down-right": "rotate-90", right: "rotate-45", left: "-rotate-135" }[direction];
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={`size-4 ${rotate} ${className}`}>
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Botón píldora con círculo de flecha, como en la referencia. */
export function PillLink({ href, children, variant = "light" }: { href: string; children: React.ReactNode; variant?: "light" | "dark" }) {
  const base = "group inline-flex items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-sm font-bold transition-colors";
  const styles =
    variant === "light"
      ? "bg-ink text-jet hover:bg-orange hover:text-ink"
      : "border border-line text-ink hover:border-moonstone";
  const dot =
    variant === "light"
      ? "bg-jet text-ink group-hover:bg-ink group-hover:text-orange"
      : "bg-jet-light text-ink group-hover:bg-moonstone";
  return (
    <a href={href} className={`${base} ${styles}`}>
      {children}
      <span className={`grid size-8 place-items-center rounded-full transition-colors ${dot}`}>
        <Arrow />
      </span>
    </a>
  );
}
