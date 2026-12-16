"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { useLanguage } from "@/content/useLanguage";
import { workCase } from "@/content/work";
import { WorkCaseCard } from "../WorkCaseCard";
import type { WorkCase } from "../WorkScreen";

export type CaseData = {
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
  /** Картинка для соцмереж (JPG або PNG); якщо її немає, у метаданих іде обкладинка. */
  shareImage: string | null;
};

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

/**
 * Сторінка кейсу: посилання «Назад до робіт», заголовок (єдиний h1), роль і рік, теги, короткий
 * опис, обкладинка на всю ширину без обрізання, нижче текст кейсу (`children`, готовий на сервері)
 * у читабельній колонці. Мова з `useLanguage`, тексти сторінки з `src/content/work.ts`, сам кейс
 * англійською. Внизу «Other work»: картки інших кейсів тією самою карткою, що на /work. Шапка й футер спільні (layout.tsx).
 */
export function CaseScreen({
  data,
  others,
  children,
}: {
  data: CaseData;
  /** Інші опубліковані кейси; порожній список: блок «Other work» не показується. */
  others: WorkCase[];
  children: ReactNode;
}) {
  const [language] = useLanguage();
  const t = workCase[language];
  const meta = [data.role, data.year].filter(Boolean).join(" · ");

  return (
    <main>
      <article className="mx-auto max-w-content px-4 py-section md:px-gutter">
        <Link
          href="/work/"
          className={`inline-flex items-center gap-2 font-sans text-small text-ink-muted underline decoration-1 underline-offset-4 hover:text-ink ${focusRing}`}
        >
          <span aria-hidden="true">←</span>
          {t.back}
        </Link>

        <header className="mt-8 md:mt-stack">
          <h1 className="font-serif text-heading font-normal text-ink">{data.name}</h1>
          {meta ? <p className="mt-4 font-sans text-body text-ink-muted">{meta}</p> : null}
          {data.tags.length > 0 ? (
            <ul aria-label={t.tagsLabel} className="mt-6 flex flex-wrap gap-2">
              {data.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-control border border-line px-3 py-2 font-sans text-caption text-ink-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}
          <p className="mt-6 max-w-prose font-sans text-body text-ink-muted md:text-lead">
            {data.shortDescription}
          </p>
        </header>

        {data.coverSize ? (
          <Image
            src={data.cover}
            alt={data.coverAlt}
            width={data.coverSize.width}
            height={data.coverSize.height}
            sizes="(min-width: 1280px) 1280px, 100vw"
            priority
            className="mt-8 h-auto w-full border border-line md:mt-stack"
          />
        ) : null}

        <div className="mx-auto mt-8 max-w-prose md:mt-stack">{children}</div>
      </article>

      {others.length > 0 ? (
        <section
          aria-labelledby="other-work"
          className="mx-auto max-w-content px-4 pb-section md:px-gutter"
        >
          <h2
            id="other-work"
            className="border-t border-line pt-8 font-serif text-heading font-normal text-ink md:pt-stack"
          >
            {t.otherWork}
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-6 md:mt-stack md:grid-cols-2 lg:grid-cols-3">
            {others.map((c) => (
              <li key={c.slug} className="flex">
                <WorkCaseCard c={c} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </main>
  );
}
