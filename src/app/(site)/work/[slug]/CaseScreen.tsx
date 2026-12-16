"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { AboutCta } from "@/components/sections/AboutCta";
import { useReveal } from "@/components/sections/useReveal";
import { about } from "@/content/about";
import { home } from "@/content/home";
import { useLanguage } from "@/content/useLanguage";
import { workCase } from "@/content/work";
import type { WorkCase } from "../WorkScreen";
import "../WorkPage.css";

export type CaseData = {
  name: string;
  /** Друга лінія назви курсивом; порожня: другої лінії немає. */
  subtitle: string;
  role: string;
  year: number | null;
  tags: string[];
  shortDescription: string;
  /** Шлях до обкладинки в `public` (Keystatic). */
  cover: string;
  coverAlt: string;
  /** Розміри файлу обкладинки: з них беруться пропорції, щоб нічого не обрізати. */
  coverSize: { width: number; height: number } | null;
  /** Картинка для соцмереж (JPG або PNG); якщо її немає, у метаданих іде обкладинка. */
  shareImage: string | null;
  /** Розміри картинки для соцмереж (або обкладинки, якщо її немає): для og:image. */
  shareSize: { width: number; height: number } | null;
};

const pad = (n: number) => String(n).padStart(2, "0");
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";
const label = "font-sans text-case-label uppercase tracking-widest text-ink-muted";

/**
 * Сторінка кейсу, контейнер як на «Про мене» (`px-4 md:px-gutter`). Перший блок від lg на весь екран
 * (`min-h-fold`: вікно мінус шапка): зліва по центру «← All work», мітка «01 / Case study», подвійна
 * назва (name прямо, subtitle курсивом), опис, лінія й Role / Year / Topics; справа по центру
 * обкладинка до 32rem цілою в тонкій рамці; нижче lg одна колонка (текст, потім обкладинка). Далі текст кейсу
 * (`children`, блоки майже на екран, що чергуються: `CaseBody`), великий блок «Other work» і заклик
 * `AboutCta`. Поява при прокрутці через `useReveal`. Мова з `useLanguage`, тексти з
 * `src/content/work.ts`, сам кейс англійською. Шапка й футер спільні (layout.tsx).
 */
export function CaseScreen({
  data,
  index,
  others,
  children,
}: {
  data: CaseData;
  /** Номер кейсу серед опублікованих (з 1) для мітки «02 / Case study». */
  index: number;
  /** Інші опубліковані кейси; порожній список: блок «Other work» не показується. */
  others: WorkCase[];
  children: ReactNode;
}) {
  const [language] = useLanguage();
  const t = workCase[language];
  const ref = useRef<HTMLElement>(null);
  useReveal(ref, "wk--motion");

  const facts = [
    { label: t.roleLabel, value: data.role || "—" },
    { label: t.yearLabel, value: data.year ? String(data.year) : "—" },
    { label: t.topicsLabel, value: data.tags.length > 0 ? data.tags.join(" · ") : "—" },
  ];

  return (
    <main ref={ref} className="overflow-x-clip">
      <article className="px-4 md:px-gutter">
        <header className="grid grid-cols-1 gap-8 py-8 md:py-stack lg:min-h-fold lg:grid-cols-12 lg:items-stretch lg:gap-x-8">
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="flex flex-col gap-6 lg:justify-center lg:flex-1">
              <p className={label}>
                <span className="font-bold text-ink">{pad(index)}</span>
                <span className="px-2">/</span>
                {t.caseStudy}
              </p>
              <h1 className="break-words font-serif text-case-name font-normal text-ink">
                <span className="block">{data.name}</span>
                {data.subtitle ? <span className="block italic">{data.subtitle}</span> : null}
              </h1>
              <p className="font-sans text-body text-ink lg:text-case-lead">{data.shortDescription}</p>
              <Link
                href="/work/"
                className={`inline-flex items-center gap-2 self-start font-sans text-case-label uppercase tracking-widest text-ink-muted underline decoration-1 underline-offset-4 hover:text-ink ${focusRing}`}
              >
                <span aria-hidden="true">←</span>
                {t.allWork}
              </Link>
            </div>
            <dl className="flex flex-wrap gap-x-6 gap-y-4 border-t border-line pt-6 lg:flex-nowrap">
              {facts.map((f) => (
                <div key={f.label} className="flex min-w-0 flex-col gap-2">
                  <dt className={label}>{f.label}</dt>
                  <dd className="font-serif text-case-value text-ink lg:text-case-fact">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {data.coverSize ? (
            <div className="lg:col-span-7 lg:flex lg:justify-end">
              <Image
                src={data.cover}
                alt={data.coverAlt}
                width={data.coverSize.width}
                height={data.coverSize.height}
                sizes="(min-width: 1024px) 736px, 100vw"
                priority
                className="h-auto w-full max-w-cover-lg border border-line object-contain lg:h-full"
              />
            </div>
          ) : null}
        </header>

        <div>{children}</div>
      </article>

      {others.length > 0 ? (
        <section aria-labelledby="other-work" className="px-4 pt-block md:px-gutter">
          <h2 id="other-work" className="font-serif text-case-section font-normal text-ink">
            {t.otherWork}
          </h2>
          <ul className="mt-6 border-b border-line">
            {others.map((c, i) => (
              <li key={c.slug} data-reveal className="border-t border-line">
                <Link
                  href={`/work/${c.slug}/`}
                  className={`group grid grid-cols-1 gap-2 py-6 lg:grid-cols-12 lg:items-center lg:gap-x-8 ${focusRing}`}
                >
                  <span className="font-sans text-case-label uppercase tracking-widest text-accent lg:col-span-1">
                    {pad(i + 1)}
                  </span>
                  <span className="break-words font-serif text-case-section font-normal text-ink lg:col-span-6">
                    {c.name}
                  </span>
                  <span className="flex items-center justify-between gap-4 font-sans text-case-text text-ink lg:col-span-5 lg:justify-end lg:gap-8">
                    {[c.role, c.year].filter(Boolean).join(" · ")}
                    <span
                      aria-hidden="true"
                      className="text-ink motion-safe:transition motion-safe:duration-300 group-hover:text-accent motion-safe:group-hover:translate-x-2"
                    >
                      →
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <AboutCta t={about[language]} label={home[language].touch} />
    </main>
  );
}
