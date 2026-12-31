export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 36 36"
        fill="none"
        strokeWidth="5"
        className="size-9"
        aria-hidden
      >
        <rect x="3" y="3" width="20" height="20" rx="7" stroke="var(--color-ipe)" />
        <rect
          x="13"
          y="13"
          width="20"
          height="20"
          rx="7"
          stroke="var(--color-esg-strong)"
        />
        {/* El amarillo vuelve a pasar por encima en un cruce: así se enganchan */}
        <path d="M23 10v6" stroke="var(--color-ipe)" />
      </svg>
      <span className="font-display text-2xl leading-none font-bold tracking-[-0.01em]">
        Elosu
      </span>
    </span>
  );
}
