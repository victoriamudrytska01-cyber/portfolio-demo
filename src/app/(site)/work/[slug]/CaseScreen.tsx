"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AboutCta } from "@/components/sections/AboutCta";
import { useScrollReveal } from "@/lib/useScrollReveal";
import { about } from "@/content/about";
import { home } from "@/content/home";
import { useLanguage } from "@/content/useLanguage";
import { workCase } from "@/content/work";
import { SplitWords } from "@/lib/SplitWords";
import { useIntro } from "@/lib/useIntro";
import { localize, type UkFields } from "../localize";
import type { WorkCase } from "../WorkScreen";
import "../WorkPage.css";

export type CaseData = {
  /** Заповнені українські поля (показуються при UA). */
  uk: UkFields;
  /** Чи є український текст кейсу. */
  hasUkText: boolean;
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
 * `src/content/work.ts`, кейс при UA з українських полів (порожні: англійські). Шапка й футер спільні (layout.tsx).
 */
export function CaseScreen({
  data: source,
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
  const data = localize(source, language);
  const ref = useRef<HTMLElement>(null);
  // Є український текст: зі зміною мови блоки нові, тож появу при прокрутці налаштовуємо заново.
  useScrollReveal(ref, data.hasUkText ? language : undefined);
  useIntro(ref);

  // Назва й subtitle понад 3 рядки: зменшуємо назву (`text-case-name-sm`), щоб верх вмістився в перший екран.
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [compactFor, setCompactFor] = useState<string | null>(null);
  const compact = compactFor === data.subtitle;
  useEffect(() => {
    const h = titleRef.current;
    if (!h || compact) return;
    const lineHeight = parseFloat(getComputedStyle(h).lineHeight);
    const lines = Math.round(h.getBoundingClientRect().height / lineHeight);
    // Понад 3 рядки або будь-яка лінія назви переноситься (рядків більше, ніж ліній): зменшуємо.
    if (lineHeight > 0 && (lines > 3 || lines > h.children.length)) setCompactFor(data.subtitle);
  }, [compact, data.name, data.subtitle, language]);
  useEffect(() => {
    const reset = () => setCompactFor(null);
    window.addEventListener("resize", reset);
    return () => window.removeEventListener("resize", reset);
  }, []);

  const facts = [
    { label: t.roleLabel, value: data.role || "—" },
    { label: t.yearLabel, value: data.year ? String(data.year) : "—" },
  ];

  // Теги Topics окремими елементами: роздільник «·» показується лише між тегами в межах рядка (якщо
  // наступний тег перейшов на новий рядок, роздільник ховається), тож крапка не стоїть на початку
  // рядка й не висить у кінці.
  const tagsRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const list = tagsRef.current;
    if (!list) return;
    const update = () => {
      const items = Array.from(list.children) as HTMLElement[];
      items.forEach((item, i) => {
        const sep = item.querySelector<HTMLElement>("[data-sep]");
        const next = items[i + 1];
        if (sep) sep.style.visibility = next && next.offsetTop > item.offsetTop ? "hidden" : "visible";
      });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(list);
    document.fonts?.ready.then(update);
    return () => observer.disconnect();
  }, [data.tags, language]);

  return (
    <main ref={ref} data-intro-root data-scroll-root className="overflow-x-clip">
      <article className="px-4 md:px-gutter">
        <header data-intro-quick className="grid grid-cols-1 gap-8 py-8 md:py-stack lg:min-h-fold lg:grid-cols-12 lg:items-stretch lg:gap-x-8 lg:pb-bottom">
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="flex flex-col gap-6 lg:justify-center lg:flex-1">
              <p data-intro="label" className={label}>
                <span className="font-bold text-ink">{pad(index)}</span>
                <span className="px-2">/</span>
                {t.caseStudy}
              </p>
              <h1
                ref={titleRef}
                data-intro="title"
                className={`break-words font-serif font-normal text-ink ${compact ? "text-case-name-sm" : "text-case-name"}`}
              >
                <span className="block">
                  <SplitWords text={data.name} />
                </span>
                {data.subtitle ? (
                  <span className="block italic">
                    <SplitWords text={data.subtitle} />
                  </span>
                ) : null}
              </h1>
              <p data-intro="text" className="max-w-desc font-sans text-body text-ink lg:text-case-lead">{data.shortDescription}</p>
              <Link
                href="/work/"
                data-intro="action"
                className={`inline-flex items-center gap-2 self-start font-sans text-case-label uppercase tracking-widest text-ink-muted underline decoration-1 underline-offset-4 hover:text-ink ${focusRing}`}
              >
                <span aria-hidden="true">←</span>
                {t.allWork}
              </Link>
            </div>
            {/* Role першим рядком на всю ширину, під ним Year і Topics двома колонками. */}
            <dl data-intro="action" className="grid grid-cols-4 items-start gap-x-8 gap-y-6 border-t border-line pt-6 lg:-mr-8">
              {facts.map((f, i) => (
                <div key={f.label} className={`flex flex-col justify-start gap-2 ${i === 0 ? "col-span-4" : ""}`}>
                  <dt className={label}>{f.label}</dt>
                  <dd className="font-serif text-case-value text-ink lg:text-case-fact">{f.value}</dd>
                </div>
              ))}
              <div className="col-span-3 flex min-w-0 flex-col justify-start gap-2">
                <dt className={label}>{t.topicsLabel}</dt>
                <dd className="font-serif text-case-value text-ink lg:text-case-fact">
                  {data.tags.length > 0 ? (
                    <ul ref={tagsRef} className="flex flex-wrap">
                      {data.tags.map((tag, i) => (
                        <li key={tag} className="whitespace-nowrap">
                          {tag}
                          {i < data.tags.length - 1 ? (
                            <span data-sep aria-hidden="true" className="px-2">
                              ·
                            </span>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    "—"
                  )}
                </dd>
              </div>
            </dl>
          </div>

          {data.coverSize ? (
            <div className="lg:col-span-7 lg:flex lg:items-center lg:justify-end">
              <Image
                src={data.cover}
                alt={data.coverAlt}
                width={data.coverSize.width}
                height={data.coverSize.height}
                sizes="(min-width: 1024px) 736px, 100vw"
                priority
                data-intro="media"
                className="h-auto w-full max-w-cover-lg border border-line"
              />
            </div>
          ) : null}
        </header>

        <div>{children}</div>
      </article>

      {others.length > 0 ? (
        <section aria-labelledby="other-work" className="px-4 pt-block md:px-gutter">
          <h2 id="other-work" data-scroll="words" className="font-serif text-case-section font-normal text-ink">
            <SplitWords text={t.otherWork} />
          </h2>
          <ul className="mt-6 border-b border-line">
            {others.map((item) => localize(item, language)).map((c, i) => (
              <li key={c.slug} data-reveal data-line className="border-t border-line">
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
