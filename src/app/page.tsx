import { Logo } from "@/components/Logo";
import { ParticleWord } from "@/components/ParticleWord";
import {
  cta,
  essence,
  headlines,
  hero,
  how,
  manifesto,
  nav,
  site,
  values,
  work,
} from "@/content/site";

const container = "mx-auto w-full max-w-7xl px-4 sm:px-8";

function GradientRule() {
  return <div className="h-0.5 w-full bg-disor-gradient" aria-hidden="true" />;
}

function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <p className="mb-8 flex items-baseline gap-3 text-sm text-disor-gray-400">
      <span className="font-bold text-disor-coral">{index}</span>
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-disor-white focus:px-4 focus:py-2 focus:text-disor-black"
      >
        Saltar al contenido
      </a>

      <header className="fixed inset-x-0 top-0 z-40 bg-disor-black/70 backdrop-blur-md">
        <div className={`${container} flex h-16 items-center justify-between`}>
          <a href="#" className="text-disor-white">
            <Logo />
          </a>
          <nav aria-label="Principal" className="hidden gap-8 text-sm font-bold sm:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="text-disor-gray-300 transition-colors hover:text-disor-white">
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#contacto"
            className="rounded-full bg-disor-white px-4 py-2 text-sm font-bold text-disor-black transition-colors hover:bg-disor-coral hover:text-disor-white"
          >
            {cta.button}
          </a>
        </div>
      </header>

      <main id="contenido">
        {/* HERO */}
        <section className="grain flex min-h-svh flex-col justify-end overflow-hidden pt-24">
          <div className={`${container} pb-10`}>
            <p className="mb-6 text-sm font-bold text-disor-gray-400">{hero.eyebrow}</p>
            <h1 className="type-ultra max-w-5xl">
              {hero.lead} <span className="text-disor-coral">{hero.highlight}</span>
            </h1>
            <ParticleWord word={hero.particleWord} className="mt-10 w-full touch-none" />
          </div>
          <div className={`${container} pb-8`}>
            <GradientRule />
          </div>
        </section>

        {/* MANIFIESTO */}
        <section id="manifiesto" className="grain scroll-mt-16 py-28 sm:py-40">
          <div className={container}>
            <SectionLabel index="01">Manifiesto</SectionLabel>
            <p className="type-headline max-w-6xl">
              {manifesto.map((part, i) => (
                <span key={i} className={part.strong ? "text-disor-white" : "text-disor-gray-500"}>
                  {part.text}
                </span>
              ))}
            </p>
          </div>
        </section>

        {/* ESENCIA */}
        <section className="bg-disor-white py-28 text-disor-black sm:py-36">
          <div className={`${container} grid gap-12 md:grid-cols-2`}>
            <div>
              <SectionLabel index="02">Esencia</SectionLabel>
              <h2 className="type-headline">{essence.title}</h2>
            </div>
            <div className="flex flex-col justify-end gap-6 text-lg leading-[1.3] text-disor-gray-700">
              {essence.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <dl className="mt-6 grid grid-cols-2 gap-6 border-t border-disor-gray-200 pt-6 text-base">
                <div>
                  <dt className="font-bold text-disor-black">¿Cómo?</dt>
                  {how.como.map((w) => (
                    <dd key={w}>{w}</dd>
                  ))}
                </div>
                <div>
                  <dt className="font-bold text-disor-black">¿Para qué?</dt>
                  {how.paraQue.map((w) => (
                    <dd key={w}>{w}</dd>
                  ))}
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* VALORES */}
        <section id="valores" className="grain scroll-mt-16 py-28 sm:py-36">
          <div className={container}>
            <SectionLabel index="03">Valores</SectionLabel>
            <h2 className="type-headline mb-14 max-w-3xl">Así Se Siente Trabajar Con Nosotros.</h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {values.map((v) => (
                <li
                  key={v.name}
                  className="group flex min-h-56 flex-col justify-between rounded-2xl border border-disor-gray-700 bg-gradient-to-br from-disor-gray-900 to-disor-gray-700/60 p-6 transition-colors hover:border-disor-gray-400"
                >
                  <h3 className="type-secondary">{v.name}</h3>
                  <p className="type-body text-disor-gray-300">{v.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CINTA DE TITULARES */}
        <section aria-label="Titulares" className="overflow-hidden border-y border-disor-gray-800 py-8">
          <div className="animate-marquee flex w-max gap-12 whitespace-nowrap">
            {[...headlines, ...headlines].map((h, i) => (
              <span key={i} className="type-secondary flex items-center gap-12" aria-hidden={i >= headlines.length}>
                {h}
                <span className="size-3 rounded-full bg-disor-coral" aria-hidden="true" />
              </span>
            ))}
          </div>
        </section>

        {/* TRABAJO */}
        <section id="trabajo" className="scroll-mt-16 py-28 sm:py-36">
          <div className={container}>
            <SectionLabel index="04">Trabajo</SectionLabel>
            <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
              <h2 className="type-headline max-w-3xl">Movimiento Que Transforma.</h2>
              <p className="text-sm text-disor-gray-400">Portfolio en preparación</p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {work.map((w, i) => (
                <li key={w.title}>
                  <article className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-disor-gray-900">
                    {/* PLACEHOLDER: reemplazar por render/video del proyecto */}
                    <div
                      className="absolute inset-0 opacity-60 transition-transform duration-700 group-hover:scale-105"
                      style={{
                        background: `radial-gradient(circle at ${30 + i * 15}% ${40 + (i % 2) * 20}%, #ffffff22 0, transparent 35%), radial-gradient(circle at ${70 - i * 10}% 70%, #e4004633 0, transparent 40%)`,
                      }}
                      aria-hidden="true"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                      <h3 className="type-secondary">{w.title}</h3>
                      <p className="text-sm text-disor-gray-300">{w.category}</p>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section id="contacto" className="scroll-mt-16 px-4 pb-8 sm:px-8">
          <div className="mx-auto max-w-7xl rounded-3xl bg-disor-gradient px-6 py-20 sm:px-14 sm:py-28">
            <h2 className="type-ultra max-w-4xl">{cta.title}</h2>
            <p className="mt-6 max-w-xl text-lg">{cta.text}</p>
            <a
              href={`mailto:${site.contactEmail}`}
              className="mt-10 inline-flex rounded-full bg-disor-white px-6 py-3 font-bold text-disor-black transition-colors hover:bg-disor-black hover:text-disor-white"
            >
              {site.contactEmail}
            </a>
          </div>
        </section>
      </main>

      <footer className="py-10">
        <div className={`${container} flex flex-wrap items-center justify-between gap-4 text-sm text-disor-gray-400`}>
          <Logo className="text-disor-white" />
          <p>Damos Vida Al Movimiento.</p>
          <p>© {new Date().getFullYear()} Disor</p>
        </div>
      </footer>
    </>
  );
}
