import { Arrow, PillLink } from "@/components/Arrow";
import { CardCarousel } from "@/components/CardCarousel";
import { Logo } from "@/components/Logo";
import { ParticleWord } from "@/components/ParticleWord";
import { ServicesAccordion } from "@/components/ServicesAccordion";
import { contact, hero, nav, philosophy, portfolio, services, site, studio } from "@/content/site";

const container = "mx-auto w-full max-w-7xl px-4 sm:px-8";

export default function Home() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-jet"
      >
        Saltar al contenido
      </a>

      <header className="fixed inset-x-0 top-0 z-40 bg-jet/60 backdrop-blur-md">
        <div className={`${container} flex h-16 items-center justify-between`}>
          <a href="#" className="text-ink">
            <Logo />
          </a>
          <nav aria-label="Principal" className="hidden gap-8 text-sm font-bold md:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="text-mute transition-colors hover:text-ink">
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#contacto"
            className="rounded-full bg-orange px-4 py-2 text-sm font-bold text-ink transition-colors hover:bg-orange-soft"
          >
            Contacto
          </a>
        </div>
      </header>

      <main id="contenido" className="overflow-x-clip">
        {/* HERO */}
        <section className="relative flex min-h-svh flex-col overflow-x-clip pt-24">
          <div aria-hidden="true" className="glow pointer-events-none absolute -left-40 -top-40 size-[36rem] opacity-70" />
          <div aria-hidden="true" className="glow pointer-events-none absolute bottom-[-10%] left-1/2 size-[44rem] -translate-x-1/2 opacity-80" />

          <div className={`${container} relative z-10 grid flex-1 gap-10 pt-6 lg:grid-cols-[1.2fr_1fr]`}>
            <div>
              <p className="mb-5 text-sm font-bold text-moonstone-light">{hero.eyebrow}</p>
              <h1 className="type-ultra">
                {hero.title[0]}
                <br />
                {hero.title[1]}
              </h1>
              <p className="mt-5 max-w-sm text-base leading-[1.35] text-ink/75">{hero.text}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <PillLink href="#contacto">{hero.primary}</PillLink>
                <PillLink href="#servicios" variant="dark">
                  {hero.secondary}
                </PillLink>
              </div>
            </div>

            <div className="flex flex-col gap-8 lg:items-end">
              <a
                href="#servicios"
                className="group flex max-w-sm gap-4 rounded-2xl border border-line bg-jet-deep/70 p-3 backdrop-blur transition-colors hover:border-moonstone"
              >
                <div aria-hidden="true" className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-moonstone-deep">
                  <div className="sphere absolute left-3 top-3 size-16" />
                  <span className="absolute bottom-2 right-2 font-mono text-[10px] text-moonstone-light">{"</>"}</span>
                </div>
                <div className="py-1">
                  <span className="rounded-full bg-moonstone px-2 py-0.5 text-[11px] font-bold text-jet">{hero.feature.label}</span>
                  <p className="mt-2 text-sm font-bold">{hero.feature.title}</p>
                  <p className="mt-1 text-xs leading-[1.35] text-mute">{hero.feature.text}</p>
                </div>
              </a>
              <dl className="grid max-w-sm grid-cols-2 gap-8">
                {hero.facts.map((f) => (
                  <div key={f.value}>
                    <dt className="type-headline">{f.value}</dt>
                    <dd className="mt-2 text-xs leading-[1.35] text-mute">{f.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Palabra gigante con la esfera "atravesándola", como la persona en la referencia. */}
          <div className="relative mt-12" aria-hidden="true">
            <p className="type-giant select-none text-center text-ink">{hero.giant}</p>
            <div className="sphere animate-float absolute left-1/2 top-[-30%] size-[34vw] max-w-[26rem] max-h-[26rem] -translate-x-1/2 mix-blend-normal" />
          </div>
        </section>

        {/* SERVICIOS */}
        <section id="servicios" className="scroll-mt-16 py-24 sm:py-32">
          <div className={container}>
            <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
              <h2 className="type-headline max-w-2xl">{services.title}</h2>
              <p className="max-w-xs text-sm leading-[1.35] text-mute">{services.text}</p>
            </div>
            <ServicesAccordion items={services.items} cta="Empezar un proyecto" />
          </div>
        </section>

        {/* PORTFOLIO */}
        <section id="portfolio" className="scroll-mt-16 py-24 sm:py-32">
          <div className={container}>
            <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
              <h2 className="type-headline">{portfolio.title}</h2>
              <p className="max-w-xs text-sm leading-[1.35] text-mute">{portfolio.text}</p>
            </div>

            {portfolio.projects.length > 0 ? (
              <ul className="grid gap-4 sm:grid-cols-2">
                {portfolio.projects.map((p) => (
                  <li key={p.title}>
                    <a
                      href={p.href ?? "#contacto"}
                      className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-jet-deep"
                    >
                      {p.image && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={p.image}
                          alt=""
                          className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      )}
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-jet-deep/90 to-transparent p-6">
                        <h3 className="type-secondary">{p.title}</h3>
                        <p className="text-sm text-ink/75">
                          {p.category}
                          {p.year && ` · ${p.year}`}
                        </p>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="relative overflow-hidden rounded-3xl border border-dashed border-line px-6 py-20 text-center sm:py-28">
                <div aria-hidden="true" className="glow pointer-events-none absolute left-1/2 top-full size-[36rem] -translate-x-1/2 -translate-y-1/2 opacity-40" />
                <div aria-hidden="true" className="relative mx-auto mb-8 flex w-fit gap-3">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="size-3 rounded-full bg-line" />
                  ))}
                </div>
                <p className="type-secondary relative mx-auto max-w-xl">{portfolio.empty.title}</p>
                <p className="relative mx-auto mt-4 max-w-md text-sm leading-[1.4] text-mute">{portfolio.empty.text}</p>
                <div className="relative mt-8 flex justify-center">
                  <PillLink href="#contacto">{portfolio.empty.cta}</PillLink>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ESTUDIO */}
        <section id="estudio" className="relative scroll-mt-16 overflow-x-clip py-24 sm:py-32">
          <div aria-hidden="true" className="glow pointer-events-none absolute -right-48 top-10 size-[48rem] opacity-80" />
          <div className={`${container} relative`}>
            <div className="grid gap-8 lg:grid-cols-[10rem_1fr_8rem]">
              <p className="text-sm font-bold">{studio.label}</p>
              <div>
                <p className="type-headline max-w-4xl">
                  {studio.statement.map((s) => (
                    <span key={s.text} className={s.accent ? "text-moonstone-light" : undefined}>
                      {s.text}
                    </span>
                  ))}
                </p>
                <p className="mt-6 max-w-sm text-sm leading-[1.35] text-ink/70">{studio.text}</p>
              </div>
              <p className="text-sm text-mute lg:text-right">{studio.side}</p>
            </div>
            <div className="mt-16">
              <CardCarousel cards={studio.cards} />
            </div>
          </div>
        </section>

        {/* FILOSOFÍA */}
        <section id="filosofia" className="relative scroll-mt-16 overflow-x-clip py-24 sm:py-32">
          <div className={`${container} grid gap-12 lg:grid-cols-[1fr_auto_1fr] lg:items-center`}>
            <div>
              <p className="mb-6 text-sm text-mute">{philosophy.label}</p>
              <h2 className="type-headline">
                {philosophy.title[0]}
                <br />
                <span className="text-orange">{philosophy.title[1]}</span>
              </h2>
              <div className="mt-10 grid max-w-md grid-cols-2 gap-3">
                <div className="rounded-2xl border border-line bg-jet-deep p-4">
                  <p className="text-xs text-mute">{philosophy.process.label}</p>
                  <ol className="mt-3 space-y-2">
                    {philosophy.process.steps.map((s, i) => (
                      <li key={s} className="flex items-center gap-2 text-sm font-bold">
                        <span className="text-xs tabular-nums text-orange">0{i + 1}</span>
                        {s}
                      </li>
                    ))}
                  </ol>
                  <div aria-hidden="true" className="mt-4 flex h-6 gap-0.5">
                    {Array.from({ length: 24 }, (_, i) => (
                      <span key={i} className={`flex-1 rounded-sm ${i < 18 ? "bg-orange" : "bg-line"}`} />
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-line bg-jet-deep p-4">
                  <p className="text-xs text-mute">{philosophy.disciplines.label}</p>
                  <ul className="mt-3 space-y-2">
                    {philosophy.disciplines.items.map((s) => (
                      <li key={s} className="text-sm font-bold">
                        {s}
                      </li>
                    ))}
                  </ul>
                  <div aria-hidden="true" className="mt-4 flex h-6 items-end gap-0.5">
                    {[40, 70, 55, 90, 35, 80, 60, 100, 45, 75, 65, 85, 50, 95].map((h, i) => (
                      <span
                        key={i}
                        className={`flex-1 rounded-sm ${i % 3 === 0 ? "bg-moonstone" : "bg-orange"}`}
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div aria-hidden="true" className="relative mx-auto size-64 sm:size-80">
              <div className="glow absolute inset-[-30%] opacity-80" />
              <div className="sphere animate-float absolute inset-0" />
              <div className="sphere absolute -right-6 bottom-6 size-14 [animation-delay:1.5s]" />
              <div className="absolute -left-4 top-8 size-8 rounded-full bg-moonstone shadow-[0_10px_40px_-5px_#6b9caa]" />
            </div>

            <div className="space-y-4 text-sm leading-[1.4] text-ink/75 lg:max-w-xs lg:justify-self-end">
              {philosophy.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <div className="pt-4">
                <PillLink href="#contacto">{philosophy.cta}</PillLink>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contacto" className="relative scroll-mt-16 overflow-hidden pt-24">
          <div aria-hidden="true" className="glow pointer-events-none absolute bottom-0 left-1/2 size-[50rem] -translate-x-1/2 translate-y-1/3 opacity-70" />
          <div className={`${container} relative`}>
            <div className="flex flex-wrap items-end justify-between gap-8">
              <div className="max-w-3xl">
                <h2 className="type-ultra">{contact.title}</h2>
                <p className="mt-6 text-lg text-ink/75">{contact.text}</p>
              </div>
              <a
                href={`mailto:${site.contactEmail}`}
                className="group inline-flex items-center gap-3 rounded-full bg-moonstone py-2 pl-6 pr-2 font-bold text-jet transition-colors hover:bg-moonstone-light"
              >
                {site.contactEmail}
                <span className="grid size-10 place-items-center rounded-full bg-jet text-ink">
                  <Arrow />
                </span>
              </a>
            </div>
            <ParticleWord word={contact.giant} className="mt-16 w-full touch-none" />
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-8">
        <div className={`${container} flex flex-wrap items-center justify-between gap-4 text-sm text-mute`}>
          <Logo className="h-5" />
          <p>Damos Vida Al Movimiento.</p>
          <p>© {new Date().getFullYear()} Disor</p>
        </div>
      </footer>
    </>
  );
}
