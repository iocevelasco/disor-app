"use client";

import { useId, useState } from "react";
import { Arrow, PillLink } from "./Arrow";

type Item = { name: string; text: string[]; isNew?: boolean };

export function ServicesAccordion({ items, cta }: { items: Item[]; cta: string }) {
  const [open, setOpen] = useState(0);
  const baseId = useId();

  return (
    <ul className="border-t border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-panel-${i}`;
        const buttonId = `${baseId}-button-${i}`;
        return (
          <li key={item.name} className="border-b border-line">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="group grid w-full grid-cols-[3rem_1fr_auto] items-center gap-4 py-6 text-left sm:grid-cols-[6rem_1fr_auto]"
              >
                <span className={`text-sm tabular-nums ${isOpen ? "text-ink" : "text-mute"}`}>[{String(i + 1).padStart(2, "0")}]</span>
                <span className="flex flex-wrap items-center gap-3">
                  <span className={`type-secondary transition-colors ${isOpen ? "text-ink" : "text-mute group-hover:text-ink"}`}>
                    {item.name}
                  </span>
                  {item.isNew && (
                    <span className="rounded-full bg-moonstone px-2.5 py-1 text-xs font-bold text-jet">Nuevo</span>
                  )}
                </span>
                <span
                  className={`grid size-10 place-items-center rounded-full transition-colors ${
                    isOpen ? "bg-ink text-jet" : "bg-jet-light text-mute group-hover:text-ink"
                  }`}
                >
                  <Arrow direction={isOpen ? "up-right" : "down-right"} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="grid gap-6 pb-8 sm:grid-cols-[6rem_1fr_1fr]"
            >
              <span className="hidden sm:block" />
              <div className="order-2 sm:order-1">
                <PillLink href="#contacto">{cta}</PillLink>
              </div>
              <div className="order-1 space-y-3 text-sm leading-[1.4] text-mute sm:order-2">
                {item.text.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
