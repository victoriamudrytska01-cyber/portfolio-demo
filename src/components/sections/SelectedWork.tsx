"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import type { WorkCase } from "@/app/(site)/work/WorkScreen";
import type { home, Language } from "@/content/home";
import "./SelectedWork.css";

const pad = (n: number) => String(n).padStart(2, "0");
const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

/**
 * Блок «Work» (id `selected-work`) на головній одразу після першого екрана: підпис «01 / WORK» у стилі
 * інших блоків і стопка широких карток опублікованих кейсів з Keystatic (за `order`; номери 01, 02, 03 за `order`, а від 1024 px стопка йде у зворотному порядку: спершу остання картка, першою за порядком NORDA лишається зверху й видна найдовше). Картка: ліворуч
 * контурний курсивний номер, мітка (перший тег кейсу), назва, Role · Year і «Open case →»; праворуч
 * обкладинка цілою. Уся картка веде на кейс. Від 1024 px (виключно) картки липнуть (sticky) і
 * наїжджають одна на одну, попередня зменшується й тьмяніє (`--p`, рахується тут за прокруткою);
 * до 1024 px і при prefers-reduced-motion це звичайні блоки одна під одною. Під стопкою контурна
 * кнопка-посилання на /work.
 */
export function SelectedWork({
  t,
  cases,
}: {
  t: (typeof home)[Language];
  cases: WorkCase[];
}) {
  const ref = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLOListElement>(null);
  const s = t.selectedWork;

  // Ефект стопки: прогрес p (0–1) для кожної картки, крім останньої, з положення наступної (нижчої на сторінці) картки.
  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;
    const media = window.matchMedia(
      "(min-width: 64.0625rem) and (prefers-reduced-motion: no-preference)",
    );
    const cards = Array.from(stack.querySelectorAll<HTMLElement>(".sw__card"));
    let frame = 0;

    const update = () => {
      frame = 0;
      cards.forEach((card, i) => {
        // Від 1024 px стопка йде у зворотному порядку (column-reverse): знизу RentFlow, зверху NORDA,
        // тож наступна за прокруткою картка це попередня в розмітці.
        const next = cards[i - 1];
        if (!media.matches || !next) {
          card.style.removeProperty("--p");
          return;
        }
        const top = parseFloat(getComputedStyle(card).top) || 0;
        const height = card.offsetHeight;
        const progress =
          (top + height - next.getBoundingClientRect().top) / height;
        card.style.setProperty(
          "--p",
          Math.max(0, Math.min(1, progress)).toFixed(3),
        );
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    media.addEventListener("change", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      media.removeEventListener("change", schedule);
    };
  }, [cases.length]);

  if (cases.length === 0) return null;

  return (
    <section
      id="selected-work"
      ref={ref}
      aria-labelledby="selected-work-title"
      className="sw scroll-mt-header px-4 pt-section md:px-gutter"
    >
      <h2
        id="selected-work-title"
        data-reveal
        className="font-sans text-caption font-normal uppercase tracking-widest text-ink-muted"
      >
        <span className="font-bold text-ink">{s.number}</span>
        <span className="px-2">/</span>
        {s.label}
      </h2>

      <ol
        ref={stackRef}
        className="sw__stack mt-8 flex flex-col gap-8 md:mt-stack"
      >
        {cases.map((c, i) => {
          const card = s.cards[c.slug];
          return (
            <li
              key={c.slug}
              className="sw__card"
              style={
                {
                  "--v": cases.length - 1 - i,
                  "--z": cases.length - i,
                } as CSSProperties
              }
            >
              <article className="sw__inner relative rounded-phone border border-line bg-surface p-6 md:p-8">
                <div className="sw__text flex flex-col items-start gap-6">
                  <span
                    aria-hidden="true"
                    className="sw__num font-serif text-display font-normal italic"
                  >
                    {pad(i + 1)}
                  </span>
                  {(card?.label ?? c.tags[0]) ? (
                    <p className="font-sans text-caption uppercase tracking-widest text-ink-muted">
                      {card?.label ?? c.tags[0]}
                    </p>
                  ) : null}
                  <h3 className="break-words font-serif text-work-name font-normal text-ink">
                    {card?.title ?? c.name}
                  </h3>
                  {card ? (
                    <p className="font-sans text-body text-ink-muted">
                      {card.description}
                    </p>
                  ) : null}
                  <p
                    className={`font-sans text-body ${card ? "text-ink" : "text-ink-muted md:text-lead"}`}
                  >
                    {card?.meta ?? [c.role, c.year].filter(Boolean).join(" · ")}
                  </p>
                  {/* Розтягнуте посилання: уся картка клікабельна, фокус видно на самому посиланні. */}
                  <Link
                    href={`/work/${c.slug}/`}
                    className={`group font-sans text-body text-ink underline decoration-line decoration-1 underline-offset-4 transition-colors after:absolute after:inset-0 hover:text-accent hover:decoration-accent ${focusRing}`}
                  >
                    {s.openCase}{" "}
                    <span
                      aria-hidden="true"
                      className="inline-block motion-safe:transition motion-safe:duration-300 motion-safe:group-hover:translate-x-2"
                    >
                      →
                    </span>
                  </Link>
                </div>

                {/* Рамка з пропорцією самої картинки (1600×1251, якщо розмір невідомий): картинка заповнює її без смуг і без обрізання. */}
                <div
                  className="sw__cover relative w-full overflow-hidden border border-line"
                  style={{
                    aspectRatio: `${c.coverSize?.width ?? 1600} / ${c.coverSize?.height ?? 1251}`,
                  }}
                >
                  <Image
                    src={c.cover}
                    alt={c.coverAlt}
                    fill
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    className="object-contain"
                  />
                </div>
              </article>
            </li>
          );
        })}
      </ol>

      <p data-reveal className="mt-8 md:mt-stack">
        <Link
          href="/work/"
          className={`inline-flex items-center gap-2 border border-ink-muted px-8 py-3 font-sans text-body text-ink transition-colors hover:border-accent hover:text-accent md:text-small ${focusRing}`}
        >
          {s.allWork}
          <span aria-hidden="true">→</span>
        </Link>
      </p>
    </section>
  );
}
