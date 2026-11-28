"use client";

import { useRef } from "react";
import { Arrow } from "./Arrow";

type Card = { title: string; text: string; tone: "orange" | "light" | "moonstone" };

const tones: Record<Card["tone"], string> = {
  orange: "bg-jet-deep text-ink",
  light: "bg-ink text-jet",
  moonstone: "bg-moonstone text-jet",
};

export function CardCarousel({ cards }: { cards: Card[] }) {
  const track = useRef<HTMLUListElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 16 : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[10rem_1fr] lg:items-end">
      <div className="order-2 flex gap-3 lg:order-1">
        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-label="Anterior"
          className="grid size-12 place-items-center rounded-full bg-ink text-jet transition-colors hover:bg-moonstone"
        >
          <Arrow direction="left" />
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          aria-label="Siguiente"
          className="grid size-12 place-items-center rounded-full bg-orange text-ink transition-colors hover:bg-orange-soft"
        >
          <Arrow direction="right" />
        </button>
      </div>
      <ul
        ref={track}
        className="order-1 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] lg:order-2 [&::-webkit-scrollbar]:hidden"
      >
        {cards.map((c, i) => (
          <li
            key={c.title}
            className={`relative flex aspect-[4/5] w-[78%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl p-6 sm:w-[calc((100%-2rem)/3)] ${tones[c.tone]}`}
          >
            {c.tone === "orange" && (
              <div
                aria-hidden="true"
                className="glow absolute -right-1/4 top-1/4 size-[120%] opacity-90"
                style={{ animationDelay: `${i}s` }}
              />
            )}
            <p className="type-headline relative">{c.title}</p>
            <div className="relative">
              <p className="mb-2 text-sm font-bold">0{i + 1}</p>
              <p className={`text-sm leading-[1.35] ${c.tone === "orange" ? "text-ink/80" : "text-jet/75"}`}>{c.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
