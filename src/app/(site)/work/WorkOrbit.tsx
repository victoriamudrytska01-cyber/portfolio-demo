"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import type { WorkCase } from "./WorkScreen";
import "./WorkPage.css";

type WorkOrbitProps = {
  cases: WorkCase[];
  /** Короткі підписи точок за slug (для кейсів без запису беруться назви). */
  shortNames: Record<string, string>;
  label: string;
  openCase: string;
  clickHint: string;
};

const fade = "motion-safe:transition-opacity motion-safe:duration-500 motion-safe:ease-out";
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/**
 * Орбіта: чотири концентричні кола (два пунктирні) з теплим світінням у центрі; по одній точці на
 * кожен кейс, вони повільно ходять колами, підписи завжди рівні. Точка й підпис — одна кнопка
 * (`aria-pressed`, зона кліку від 44 px) і вибирають кейс. У центрі обкладинка вибраного кейсу
 * цілою (object-contain у рамці), назва й посилання «Open case»; усі кейси лежать один на одному,
 * видимий лише вибраний (плавна зміна, неактивні `invisible`, тож без фокусу). Рух стоїть, поки
 * курсор або фокус на орбіті, і вимкнений при prefers-reduced-motion (WorkPage.css).
 */
export function WorkOrbit({ cases, shortNames, label, openCase, clickHint }: WorkOrbitProps) {
  const [selected, setSelected] = useState(0);

  return (
    <figure className="wo mx-auto w-full max-w-orbit px-6 md:px-8 lg:px-0">
      <div role="group" aria-label={label} className="relative aspect-square w-full">
        <span aria-hidden="true" className="wo-glow" />
        <span aria-hidden="true" className="wo-ring wo-ring--1 rounded-full border border-line" />
        <span aria-hidden="true" className="wo-ring wo-ring--2 rounded-full border border-dashed border-line" />
        <span aria-hidden="true" className="wo-ring wo-ring--3 rounded-full border border-line" />
        <span aria-hidden="true" className="wo-ring wo-ring--4 rounded-full border border-dashed border-line" />

        {/* Центр: обкладинка, назва, посилання. Не перехоплює кліки по точках. */}
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 text-center">
          <div className="relative aspect-cover w-9/20 overflow-hidden border border-line bg-surface">
            {cases.map((c, i) => (
              <Image
                key={c.slug}
                src={c.cover}
                alt={i === selected ? c.coverAlt : ""}
                aria-hidden={i === selected ? undefined : true}
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 330px, 45vw"
                className={`object-contain ${fade} ${i === selected ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
          <div className="grid w-3/4 justify-items-center">
            {cases.map((c, i) => (
              <div
                key={c.slug}
                aria-hidden={i === selected ? undefined : true}
                className={`col-start-1 row-start-1 flex flex-col items-center gap-3 ${fade} ${
                  i === selected ? "visible opacity-100" : "invisible opacity-0"
                }`}
              >
                <p className="font-serif text-lead text-ink">{c.name}</p>
                <Link
                  href={`/work/${c.slug}/`}
                  className={`pointer-events-auto font-sans text-small uppercase tracking-widest text-ink underline decoration-1 underline-offset-4 hover:text-accent ${focusRing}`}
                >
                  {openCase} <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Точки: кожна на своєму колі зі своїм початковим кутом і швидкістю. */}
        {cases.map((c, i) => {
          const ring = 3 - (i % 2); // кола 3 і 2; перший кейс на зовнішньому, подалі від обкладинки
          const angle = Math.round((i * 360) / cases.length + (3 - ring) * 40);
          const on = i === selected;
          return (
            <span
              key={c.slug}
              className={`wo-arm wo-arm--${ring} z-20`}
              style={{ "--a": `${angle}deg` } as CSSProperties}
            >
              <button
                type="button"
                aria-pressed={on}
                aria-label={c.name}
                onClick={() => setSelected(i)}
                className={`pointer-events-auto absolute top-0 left-1/2 size-hit -translate-x-1/2 -translate-y-1/2 cursor-pointer ${focusRing}`}
              >
                <span className="wo-up relative flex size-full items-center justify-center">
                  <span
                    aria-hidden="true"
                    className={`rounded-full transition ${on ? "size-dot-lg bg-accent" : "size-dot bg-ink-muted"}`}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute top-full -mt-2 left-1/2 w-orbit-label -translate-x-1/2 text-center font-sans text-small uppercase tracking-widest ${
                      on ? "text-ink" : "text-ink-muted"
                    }`}
                  >
                    {shortNames[c.slug] ?? c.name}
                  </span>
                </span>
              </button>
            </span>
          );
        })}
      </div>
      <figcaption className="mt-4 text-center font-sans text-caption uppercase tracking-widest text-ink-muted">
        {clickHint}
      </figcaption>
    </figure>
  );
}
