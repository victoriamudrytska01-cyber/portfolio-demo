"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/content/useLanguage";
import { workPage } from "@/content/work";

export type WorkCase = {
  slug: string;
  name: string;
  role: string;
  year: number | null;
  tags: string[];
  shortDescription: string;
  /** Шлях до обкладинки в `public` (Keystatic). */
  cover: string;
  coverAlt: string;
  /** Розміри файлу обкладинки: з них беруться пропорції, щоб нічого не обрізати. */
  coverSize: { width: number; height: number } | null;
};

const pad = (n: number) => String(n).padStart(2, "0");
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

/**
 * Сторінка «Роботи»: вступ (єдиний h1) і стопка секцій-кейсів. Від lg кожна секція майже на весь
 * екран (`min-h-case`) і `sticky top-0`, тож наступна виїжджає поверх попередньої; нижче lg звичайна
 * вертикальна прокрутка. При prefers-reduced-motion накладання й збільшення обкладинки вимкнені
 * (`motion-safe:`). Секція клікабельна через розтягнуте посилання «View case study» (`after:` на
 * всю секцію), вкладених посилань немає. Збоку від lg покажчик «01 · 02 · 03»: активний кейс
 * визначає IntersectionObserver (секція, що перетинає середину вікна; з кількох береться остання),
 * клік гортає до кейсу. Кейси приходять із сервера без чернеток і за `order`. Мова з `useLanguage`,
 * кейси англійською. Шапка й футер спільні (layout.tsx).
 */
export function WorkScreen({ cases }: { cases: WorkCase[] }) {
  const [language] = useLanguage();
  const t = workPage[language];
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  // Активний кейс: серед секцій, що перетинають середину вікна, остання (вона лежить зверху).
  useEffect(() => {
    const sections = sectionRefs.current.filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;
    const crossing = new Set<number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const index = sections.indexOf(entry.target as HTMLElement);
          if (entry.isIntersecting) crossing.add(index);
          else crossing.delete(index);
        }
        if (crossing.size > 0) setActive(Math.max(...crossing));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [cases.length]);

  // Секції липнуть до верху, тож scrollIntoView на них не працює: рахуємо позицію від непорушного
  // контейнера як суму висот секцій перед кейсом.
  const goTo = (index: number) => {
    const list = listRef.current;
    if (!list) return;
    const above = sectionRefs.current
      .slice(0, index)
      .reduce((sum, el) => sum + (el?.offsetHeight ?? 0), 0);
    const top = list.getBoundingClientRect().top + window.scrollY + above;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <main>
      <section className="mx-auto max-w-content px-4 pt-section pb-8 md:px-gutter md:pb-stack">
        <h1 className="font-serif text-heading font-normal text-ink lg:text-display">{t.title}</h1>
        <p className="mt-6 max-w-lead font-sans text-body text-ink-muted md:text-lead">{t.intro}</p>
      </section>

      {cases.length > 0 ? (
        <div ref={listRef} className="relative">
          {/* Покажчик: колонка зліва, липне до середини вікна, лише від lg. */}
          <div className="pointer-events-none absolute top-0 bottom-0 left-2 z-20 hidden lg:block">
            <nav
              aria-label={t.indexLabel}
              className="pointer-events-auto sticky top-1/2 -translate-y-1/2"
            >
              <ul className="flex flex-col items-center gap-2 font-sans text-caption">
                {cases.map((c, i) => (
                  <li key={c.slug} className="flex flex-col items-center gap-2">
                    {i > 0 ? (
                      <span aria-hidden="true" className="text-ink-muted">
                        ·
                      </span>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-current={i === active ? "true" : undefined}
                      aria-label={`${t.goToCase} ${pad(i + 1)}: ${c.name}`}
                      className={`cursor-pointer transition ${focusRing} ${
                        i === active ? "text-ink underline underline-offset-4" : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      {pad(i + 1)}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {cases.map((c, i) => (
            <section
              key={c.slug}
              id={`case-${c.slug}`}
              ref={(el) => {
                sectionRefs.current[i] = el;
              }}
              className="group relative border-t border-line bg-canvas py-8 md:py-stack lg:min-h-case lg:py-0 lg:motion-safe:sticky lg:motion-safe:top-0"
            >
              <div className="mx-auto grid max-w-content grid-cols-1 gap-8 px-4 md:px-gutter lg:min-h-case lg:grid-cols-12 lg:items-center lg:gap-x-8">
                <div className="overflow-hidden lg:col-span-7 lg:col-start-6 lg:row-start-1">
                  <Image
                    src={c.cover}
                    alt={c.coverAlt}
                    width={c.coverSize?.width ?? 1600}
                    height={c.coverSize?.height ?? 1251}
                    priority={i === 0}
                    sizes="(min-width: 1280px) 750px, (min-width: 1024px) 58vw, 100vw"
                    className="h-auto w-full motion-safe:transition motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-105 motion-safe:group-focus-within:scale-105"
                  />
                </div>

                <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:py-section">
                  <p className="font-sans text-caption uppercase tracking-widest text-ink-muted">
                    {pad(i + 1)} / {pad(cases.length)}
                  </p>
                  <h2 className="break-words font-serif text-heading font-normal text-ink lg:text-display">
                    {c.name}
                  </h2>
                  <p className="font-sans text-body text-ink-muted">
                    {[c.role, c.year].filter(Boolean).join(" · ")}
                  </p>
                  <p className="max-w-prose font-sans text-body text-ink md:text-lead">
                    {c.shortDescription}
                  </p>
                  {c.tags.length > 0 ? (
                    <ul className="flex flex-wrap gap-2">
                      {c.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-control border border-line px-3 py-2 font-sans text-caption text-ink-muted"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {/* Розтягнуте посилання: after: накриває всю секцію, тож клікабельна вона вся. */}
                  <Link
                    href={`/work/${c.slug}/`}
                    className={`mt-2 font-sans text-body text-ink underline decoration-1 underline-offset-4 after:absolute after:inset-0 hover:text-accent ${focusRing}`}
                  >
                    {t.viewCase} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </section>
          ))}
        </div>
      ) : (
        <p className="mx-auto max-w-content border-t border-line px-4 py-8 font-sans text-body text-ink-muted md:px-gutter md:py-stack">
          {t.empty}
        </p>
      )}
    </main>
  );
}
