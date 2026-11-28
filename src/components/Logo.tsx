/**
 * Logotipo de Disor (versión web: tinta + puntos naranjas).
 * Los SVG se generan con `node scripts/build-logos.mjs` (ver public/brand/).
 */
export function Logo({ className = "h-6" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/brand/logo-web.svg" alt="Disor" width={98} height={28} className={`w-auto ${className}`} />;
}

