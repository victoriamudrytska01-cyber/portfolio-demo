"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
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

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

// Кола з рівними відстанями: тонке суцільне, пунктирне, товстіше суцільне, зовнішнє пунктирне.
// Пунктирні (2 і 4) повільно обертаються.
const rings = [
  "border border-line",
  "border border-dashed border-line",
  "border-2 border-line",
  "border border-dashed border-line",
];

// Декоративні точки без підписів: [коло, початковий кут].
const decor: [number, number][] = [
  [1, 20],
  [2, 200],
  [3, 60],
  [4, 150],
  [3, 250],
  [4, 330],
  [2, 90],
  [1, 280],
];

/**
 * Орбіта: чотири концентричних кола (пунктирні повільно обертаються в різні боки) з теплим
 * світінням, що «дихає» (9 с), у центрі. По точці на кожен кейс (кола 2 і 3) з підписом, що
 * завжди рівний, плюс вісім тьмяніших декоративних точок. Точка з підписом — одна кнопка
 * (`aria-pressed`, зона кліку від 44 px); вибір іншого кейсу пускає від центру тонку хвилю.
 * У центрі обкладинка вибраного кейсу цілою (`object-contain` у рамці) — вона й посилання на кейс
 * (на hover трохи збільшується; для клавіатури є окреме «Open case»), під нею назва. Паралакс:
 * над hero кола зсуваються за курсором, внутрішні сильніше (лише від lg, з мишею і без
 * prefers-reduced-motion). Рух стоїть, поки курсор або фокус на орбіті. Стилі й анімації в
 * WorkPage.css, без залежностей.
 */
export function WorkOrbit({ cases, shortNames, label, openCase, clickHint }: WorkOrbitProps) {
  const [selected, setSelected] = useState(0);
  const [pulse, setPulse] = useState(0);
  const ref = useRef<HTMLElement>(null);

  const select = (index: number) => {
    if (index === selected) return;
    setSelected(index);
    setPulse((p) => p + 1);
  };

  // Паралакс: нормований зсув курсора відносно центру hero кладемо в --px і --py орбіти.
  useEffect(() => {
    const orbit = ref.current;
    const hero = orbit?.closest("section");
    if (!orbit || !hero) return;
    const allowed = window.matchMedia(
      "(min-width: 64rem) and (hover: hover) and (prefers-reduced-motion: no-preference)",
    );
    const move = (event: PointerEvent) => {
      if (!allowed.matches) return;
      const box = hero.getBoundingClientRect();
      const x = ((event.clientX - box.left) / box.width - 0.5) * 2;
      const y = ((event.clientY - box.top) / box.height - 0.5) * 2;
      orbit.style.setProperty("--px", x.toFixed(3));
      orbit.style.setProperty("--py", y.toFixed(3));
    };
    const reset = () => {
      orbit.style.setProperty("--px", "0");
      orbit.style.setProperty("--py", "0");
    };
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", reset);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
    };
  }, []);

  const current = cases[selected];

  return (
    <figure ref={ref} className="wo mx-auto w-full max-w-orbit px-6 md:px-8 lg:w-21/20 lg:translate-x-1/40 lg:px-0">
      <div role="group" aria-label={label} className="relative aspect-square w-full">
        <span aria-hidden="true" className="wo-glow" />
        {rings.map((style, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`wo-ring wo-ring--${i + 1} rounded-full ${style}`}
          />
        ))}
        {pulse > 0 ? (
          <span
            key={pulse}
            aria-hidden="true"
            className="wo-wave rounded-full border border-ink-muted"
          />
        ) : null}

        {/* Декоративні точки: менші й тьмяніші за точки проєктів, без підписів. */}
        {decor.map(([ring, angle], i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`wo-arm wo-arm--r${ring}`}
            style={{ "--a": `${angle}deg` } as CSSProperties}
          >
            <span className="absolute top-0 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink-muted opacity-50" />
          </span>
        ))}

        {/* Центр: обкладинка (посилання), назва, «Open case». Не перехоплює кліки по точках. */}
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 text-center">
          <div className="wo-cover relative aspect-cover w-48/125 overflow-hidden lg:w-183/500 border border-line bg-surface">
            {cases.map((c, i) => (
              <Image
                key={c.slug}
                src={c.cover}
                alt={i === selected ? c.coverAlt : ""}
                aria-hidden={i === selected ? undefined : true}
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 295px, 39vw"
                className={`object-contain ${i === selected ? "opacity-100" : "opacity-0"}`}
              />
            ))}
            {current ? (
              <Link
                href={`/work/${current.slug}/`}
                aria-label={current.name}
                tabIndex={-1}
                className="pointer-events-auto absolute inset-0 z-10 cursor-pointer"
              />
            ) : null}
          </div>
          <div className="grid w-3/4 justify-items-center">
            {cases.map((c, i) => (
              <div
                key={c.slug}
                aria-hidden={i === selected ? undefined : true}
                className={`col-start-1 row-start-1 flex flex-col items-center gap-4 motion-safe:transition-opacity motion-safe:duration-500 motion-safe:ease-out ${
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

        {/* Точки проєктів: кола 3 і 4, свій початковий кут і швидкість. */}
        {cases.map((c, i) => {
          const ring = 3 - (i % 2); // кола 3 і 2; перший кейс на колі 3, подалі від обкладинки
          const angle = Math.round((i * 360) / cases.length + (3 - ring) * 40);
          const on = i === selected;
          return (
            <span
              key={c.slug}
              className={`wo-arm wo-arm--r${ring} z-20`}
              style={{ "--a": `${angle}deg` } as CSSProperties}
            >
              <button
                type="button"
                aria-pressed={on}
                aria-label={c.name}
                onClick={() => select(i)}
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
