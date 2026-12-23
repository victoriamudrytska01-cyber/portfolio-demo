"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useScrollReveal } from "@/lib/useScrollReveal";
import { useLanguage } from "@/content/useLanguage";
import { SplitWords } from "@/lib/SplitWords";
import { useIntro } from "@/lib/useIntro";
import { orbitShortNames, projectsTitle, workPage } from "@/content/work";
import { localize, type UkFields } from "./localize";
import { WorkOrbit } from "./WorkOrbit";
import "./WorkPage.css";

export type WorkCase = {
  /** Заповнені українські поля (показуються при UA). */
  uk: UkFields;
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
 * `order`. Тексти й мова з `src/content/work.ts`, кейси при UA з українських полів (порожні: англійські). Шапка й футер спільні.
 */
export function WorkScreen({ cases: source }: { cases: WorkCase[] }) {
  const [language] = useLanguage();
  const cases = source.map((c) => localize(c, language));
  const t = workPage[language];
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref);
  useIntro(ref);

  return (
    <main ref={ref} data-intro-root data-scroll-root className="overflow-x-clip">
      <section className="px-4 pt-stack pb-8 md:px-gutter md:pb-stack">
        <div className="wk-hero grid grid-cols-1 gap-8">
          {/* Ліва колонка: один компактний блок з однаковими відступами (32), 40rem, від lg вирівняний по
              верху й опущений на ≈9,8% висоти hero (lg:top-59/600), без розтягування й притискання донизу. */}
          <div className="flex max-w-hero-text flex-col gap-8 lg:col-start-1 lg:row-start-1 lg:gap-stack lg:self-center">
            <h1 data-intro="title" className="font-serif text-heading font-normal text-ink lg:text-hero">
              <span className="block">
                <SplitWords text={projectsTitle(cases.length, language)} />
              </span>
              <span className="block italic">
                <SplitWords text={t.italic} />
              </span>
            </h1>
            <p data-intro="text" className="text-pretty font-sans text-body text-ink md:text-lead lg:text-hero-lead">{t.lead}</p>
            <p data-intro="text" className="text-pretty font-sans text-body text-ink-muted lg:text-hero-body">{t.text}</p>
            <dl data-intro="text" className="flex flex-wrap justify-between gap-x-6 gap-y-4 border-t border-line pt-8 lg:pt-stack">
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
            <div data-intro="visual" className="max-md:order-first lg:col-start-2 lg:row-start-1 lg:self-start">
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
        <ol className="px-4 pb-section md:px-gutter">
          {cases.map((c, i) => {
            const flip = i % 2 === 1;
            return (
              <li
                key={c.slug}
                data-reveal
                data-line
                className="grid grid-cols-1 items-start gap-8 border-t border-line py-8 md:py-stack xl:grid-cols-50 xl:gap-x-0 lg:py-section"
              >
                <Link
                  href={`/work/${c.slug}/`}
                  aria-label={c.name}
                  data-scroll="photo"
                  className={`wk-photo block overflow-hidden border border-line ${focusRing} ${
                    flip ? "xl:col-span-29 xl:col-start-22 xl:row-start-1" : "xl:col-span-29 xl:col-start-1 xl:row-start-1"
                  }`}
                >
                  <Image
                    src={c.cover}
                    alt={c.coverAlt}
                    width={c.coverSize?.width ?? 1600}
                    height={c.coverSize?.height ?? 1251}
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    // Обкладинки перших двох карток вантажаться одразу (поза першим екраном, але поруч), решта по мірі наближення.
                    loading={i < 2 ? "eager" : "lazy"}
                    fetchPriority={i < 2 ? "high" : "auto"}
                    className="h-auto w-full"
                  />
                </Link>

                <div
                  className={`flex flex-col items-start gap-6 ${
                    flip ? "xl:col-span-18 xl:col-start-1 xl:row-start-1" : "xl:col-span-18 xl:col-start-33 xl:row-start-1"
                  }`}
                >
                  <span aria-hidden="true" className="wk-outline font-serif text-display font-normal italic xl:text-case-number">
                    {pad(i + 1)}
                  </span>
                  <h2 className="break-words font-serif text-heading font-normal text-ink xl:text-case-title">{c.name}</h2>
                  <p className="font-sans text-body text-ink-muted md:text-lead xl:text-hero-body">{c.shortDescription}</p>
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
                  <dl data-line className="grid w-full grid-cols-2 gap-6 border-t border-line pt-6">
                    <div className="flex flex-col gap-2">
                      <dt className={caps}>{t.roleLabel}</dt>
                      <dd className="font-sans text-body text-ink">{c.role}</dd>
                    </div>
                    <div className="flex flex-col gap-2">
                      <dt className={caps}>{t.yearLabel}</dt>
                      <dd className="font-sans text-body text-ink">{c.year ?? "—"}</dd>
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
        <p className="border-t border-line px-4 py-8 font-sans text-body text-ink-muted md:px-gutter md:py-stack">
          {t.empty}
        </p>
      )}
    </main>
  );
}
