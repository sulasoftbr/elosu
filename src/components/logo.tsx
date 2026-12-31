export function Marca({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      strokeWidth="5"
      className={className}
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
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Marca className="size-8" />
      <span className="text-[1.375rem] leading-none font-semibold tracking-[-0.03em]">
        Elosu
      </span>
    </span>
  );
}
