"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/Button/Button";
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
};

// Плавна зміна: від motion-safe, тож при prefers-reduced-motion кейс міняється миттєво.
const fade = "motion-safe:transition-all motion-safe:duration-500 motion-safe:ease-out";

/**
 * Сторінка «Роботи»: рядок із заголовком (єдиний h1) і підписом, велика головна панель активного
 * кейсу (обкладинка фоном із темним накладанням, перший тег, назва, опис, кнопка на кейс) і ряд
 * мініатюр-кнопок (`aria-pressed`), що перемикають активний кейс. Усі обкладинки й тексти лежать
 * у панелі одразу, неактивні лише прозорі: так зміна плавна без стрибків і без завантаження.
 * Кейси приходять із сервера відфільтровані (без чернеток) і за `order`; активний за
 * замовчуванням перший. Мова з `useLanguage`, кейси англійською. Шапка й футер спільні (layout.tsx).
 */
export function WorkScreen({ cases }: { cases: WorkCase[] }) {
  const [language] = useLanguage();
  const t = workPage[language];
  const [activeSlug, setActiveSlug] = useState(cases[0]?.slug);

  return (
    <main>
      <section
        id="work-list"
        className="mx-auto max-w-content scroll-mt-header px-4 py-section md:px-gutter"
      >
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between md:gap-6">
          <h1 className="font-serif text-heading font-normal text-ink">{t.title}</h1>
          <p className="font-sans text-small text-ink-muted">{t.caption}</p>
        </div>

        {cases.length > 0 ? (
          <>
            {/* Головна панель: усі кейси стоять один на одному, видимий лише активний. */}
            <div className="relative mt-8 min-h-feature overflow-hidden border border-line bg-surface md:mt-stack lg:min-h-feature-lg">
              {cases.map((c, i) => {
                const active = c.slug === activeSlug;
                return (
                  <Image
                    key={c.slug}
                    src={c.cover}
                    alt={active ? c.coverAlt : ""}
                    aria-hidden={active ? undefined : true}
                    fill
                    priority={i === 0}
                    sizes="(min-width: 1280px) 1280px, 100vw"
                    className={`object-cover ${fade} ${active ? "opacity-100" : "opacity-0"}`}
                  />
                );
              })}
              {/* Темне накладання: знизу вгору на вузьких екранах, зліва направо від md. */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-canvas/95 via-canvas/75 to-canvas/40 md:bg-gradient-to-r md:from-canvas/95 md:via-canvas/90 md:to-canvas/30"
              />
              <div className="relative grid min-h-feature items-end p-6 md:p-8 lg:min-h-feature-lg lg:items-center lg:p-gutter">
                {cases.map((c) => {
                  const active = c.slug === activeSlug;
                  return (
                    <div
                      key={c.slug}
                      aria-hidden={active ? undefined : true}
                      className={`col-start-1 row-start-1 flex max-w-lead flex-col items-start gap-4 md:max-w-prose ${fade} ${
                        active ? "visible opacity-100" : "invisible opacity-0"
                      }`}
                    >
                      {c.tags[0] ? (
                        <p className="font-sans text-small lowercase tracking-widest text-ink-muted">
                          {c.tags[0]}
                        </p>
                      ) : null}
                      <h2 className="break-words font-display text-heading text-ink lg:text-display">
                        {c.name}
                      </h2>
                      <p className="font-sans text-body text-ink md:text-lead">{c.shortDescription}</p>
                      <Button href={`/work/${c.slug}/`} withArrow>
                        {t.cta}
                      </Button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Мініатюри: на телефоні стовпчик рядків, від md ряд карток однакової ширини. */}
            <ul
              aria-label={t.switcherLabel}
              className="mt-6 flex flex-col gap-3 md:grid md:grid-flow-col md:auto-cols-fr md:gap-6"
            >
              {cases.map((c) => {
                const active = c.slug === activeSlug;
                return (
                  <li key={c.slug} className="flex">
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveSlug(c.slug)}
                      className={`flex w-full cursor-pointer items-center gap-4 border bg-surface p-3 text-left font-sans transition md:flex-col md:items-stretch md:gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                        active ? "border-accent" : "border-line hover:border-ink-muted"
                      }`}
                    >
                      <span className="relative block aspect-cover w-thumb shrink-0 overflow-hidden bg-canvas md:w-full">
                        <Image
                          src={c.cover}
                          alt=""
                          fill
                          sizes="(min-width: 768px) 33vw, 112px"
                          className="object-cover"
                        />
                      </span>
                      <span className="flex min-w-0 flex-col gap-2">
                        <span className="text-body font-medium text-ink">{c.name}</span>
                        <span className="text-caption text-ink-muted">{c.role}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        ) : (
          <p className="mt-8 border-t border-line pt-8 font-sans text-body text-ink-muted md:mt-stack md:pt-stack">
            {t.empty}
          </p>
        )}
      </section>
    </main>
  );
}
