"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useReveal } from "@/components/sections/useReveal";
import { useLanguage } from "@/content/useLanguage";
import { orbitShortNames, workPage } from "@/content/work";
import { WorkOrbit } from "./WorkOrbit";
import "./WorkPage.css";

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
const caps = "font-sans text-caption uppercase tracking-widest text-ink-muted";

/**
 * Сторінка «Роботи»: hero (від lg у дві колонки: заголовок, абзаци й три
 * показники; праворуч орбіта `WorkOrbit`) і нижче список кейсів зигзагом (фото й текст по черзі
 * ліворуч і праворуч, від 1024 px; нижче одна колонка). Поява рядків при прокрутці через
 * `useReveal` (один раз; фото й текст в'їжджають із протилежних країв від lg, нижче знизу вгору;
 * при prefers-reduced-motion усе видно одразу). Кейси приходять із сервера без чернеток і за
 * `order`. Тексти й мова з `src/content/work.ts`, самі кейси англійською. Шапка й футер спільні.
 */
export function WorkScreen({ cases }: { cases: WorkCase[] }) {
  const [language] = useLanguage();
  const t = workPage[language];
  const ref = useRef<HTMLElement>(null);
  useReveal(ref, "wk--motion");

  return (
    <main ref={ref} className="overflow-x-clip">
      <section className="px-4 pt-stack pb-8 md:px-gutter md:pb-stack">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-20 lg:gap-x-8">
          {/* Ліва колонка: один компактний блок з однаковими відступами (32), 40rem, від lg вирівняний по
              верху й опущений на 11% висоти hero (lg:top-11/100), без розтягування й притискання донизу. */}
          <div className="flex max-w-hero-text flex-col gap-8 lg:relative lg:top-11/100 lg:col-span-11 lg:col-start-1 lg:row-start-1 lg:gap-stack lg:self-start">
            <h1 className="font-serif text-heading font-normal text-ink lg:text-hero">
              <span className="block">{t.title}</span>
              <span className="block italic">{t.italic}</span>
            </h1>
            <p className="text-pretty font-sans text-body text-ink md:text-lead lg:text-hero-lead">{t.lead}</p>
            <p className="text-pretty font-sans text-body text-ink-muted lg:text-hero-body">{t.text}</p>
            <dl className="flex flex-wrap justify-between gap-x-6 gap-y-4 border-t border-line pt-8 lg:pt-stack">
              <div className="flex flex-col gap-2">
                <dt className={`${caps} lg:text-hero-caption`}>{t.casesLabel}</dt>
                <dd className="font-sans text-body text-ink lg:text-hero-body">{cases.length}</dd>
              </div>
              <div className="flex flex-col gap-2">
                <dt className={`${caps} lg:text-hero-caption`}>{t.focusLabel}</dt>
                <dd className="whitespace-nowrap font-sans text-body text-ink lg:text-hero-body">{t.focusValue}</dd>
              </div>
              <div className="flex flex-col gap-2">
                <dt className={`${caps} lg:text-hero-caption`}>{t.toolLabel}</dt>
                <dd className="font-sans text-body text-ink lg:text-hero-body">{t.toolValue}</dd>
              </div>
            </dl>
          </div>

          {cases.length > 0 ? (
            <div className="lg:col-span-11 lg:col-start-10 lg:row-start-1 lg:-mr-gutter lg:-translate-x-gutter">
              <WorkOrbit
                cases={cases}
                shortNames={Object.fromEntries(
                  cases.map((c) => [c.slug, orbitShortNames[c.slug]?.[language] ?? c.name]),
                )}
                label={t.orbitLabel}
                openCase={t.openCase}
                clickHint={t.clickHint}
              />
            </div>
          ) : null}
        </div>
      </section>

      {cases.length > 0 ? (
        <ol className="mx-auto max-w-content px-4 pb-section md:px-gutter">
          {cases.map((c, i) => {
            const flip = i % 2 === 1;
            return (
              <li
                key={c.slug}
                className="grid grid-cols-1 items-center gap-8 border-t border-line py-8 md:py-stack lg:grid-cols-12 lg:gap-x-8 lg:py-section"
              >
                <Link
                  href={`/work/${c.slug}/`}
                  aria-label={c.name}
                  data-reveal={flip ? "right" : "left"}
                  className={`wk-photo block overflow-hidden border border-line ${focusRing} ${
                    flip ? "lg:col-span-7 lg:col-start-6 lg:row-start-1" : "lg:col-span-7 lg:col-start-1 lg:row-start-1"
                  }`}
                >
                  <Image
                    src={c.cover}
                    alt={c.coverAlt}
                    width={c.coverSize?.width ?? 1600}
                    height={c.coverSize?.height ?? 1251}
                    sizes="(min-width: 1280px) 750px, (min-width: 1024px) 58vw, 100vw"
                    className="h-auto w-full"
                  />
                </Link>

                <div
                  data-reveal={flip ? "left" : "right"}
                  className={`flex flex-col items-start gap-4 ${
                    flip ? "lg:col-span-5 lg:col-start-1 lg:row-start-1" : "lg:col-span-5 lg:col-start-8 lg:row-start-1"
                  }`}
                >
                  <span aria-hidden="true" className="wk-outline font-serif text-display font-normal italic">
                    {pad(i + 1)}
                  </span>
                  <h2 className="break-words font-serif text-heading font-normal text-ink">{c.name}</h2>
                  <p className="font-sans text-body text-ink-muted md:text-lead">{c.shortDescription}</p>
                  {c.tags.length > 0 ? (
                    <ul className="flex flex-wrap gap-2">
                      {c.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-control border border-line px-3 py-2 font-sans text-caption uppercase tracking-widest text-ink-muted"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  <dl className="grid w-full grid-cols-2 gap-4 border-t border-line pt-4">
                    <div className="flex flex-col gap-2">
                      <dt className={caps}>{t.roleLabel}</dt>
                      <dd className="font-sans text-body text-ink lg:text-hero-body">{c.role}</dd>
                    </div>
                    <div className="flex flex-col gap-2">
                      <dt className={caps}>{t.yearLabel}</dt>
                      <dd className="font-sans text-body text-ink lg:text-hero-body">{c.year ?? "—"}</dd>
                    </div>
                  </dl>
                  <Link
                    href={`/work/${c.slug}/`}
                    className={`font-sans text-body text-ink underline decoration-1 underline-offset-4 hover:text-accent ${focusRing}`}
                  >
                    {t.viewCase} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="mx-auto max-w-content border-t border-line px-4 py-8 font-sans text-body text-ink-muted md:px-gutter md:py-stack">
          {t.empty}
        </p>
      )}
    </main>
  );
}
