/**
 * PLACEHOLDER del logotipo.
 * El manual prohíbe recomponer el logo con texto: cuando tengas los SVG oficiales,
 * guardalos en public/brand/ (logo-white.svg, logo-black.svg, symbol.svg) y
 * reemplazá este componente por un <img src="/brand/logo-white.svg" alt="Disor" />.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xl font-extrabold tracking-[-0.04em] ${className}`}
      aria-label="Disor"
    >
      <span aria-hidden="true" className="relative inline-block size-6 rounded-full border-[5px] border-current">
        <span className="absolute left-1/2 top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-disor-coral" />
      </span>
      <span aria-hidden="true">disor</span>
    </span>
  );
}
