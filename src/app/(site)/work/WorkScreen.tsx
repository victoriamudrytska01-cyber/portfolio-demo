"use client";

import { WorkCard } from "@/components/WorkCard/WorkCard";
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

/**
 * Сторінка «Роботи»: заголовок (єдиний h1), вступ і сітка карток кейсів (1 колонка на телефоні,
 * 2 від md, 3 від lg). Кейси приходять із сервера вже відфільтровані (без чернеток) і відсортовані
 * за `order`. Тексти сторінки й мова з `src/content/work.ts`; самі кейси англійською, як у Keystatic.
 * Шапка й футер спільні (layout.tsx).
 */
export function WorkScreen({ cases }: { cases: WorkCase[] }) {
  const [language] = useLanguage();
  const t = workPage[language];

  return (
    <main>
      <section
        id="work-list"
        className="mx-auto max-w-content scroll-mt-header px-4 py-section md:px-gutter"
      >
        <h1 className="font-serif text-heading font-normal text-ink lg:text-display">{t.title}</h1>
        <p className="mt-6 max-w-lead font-sans text-body text-ink-muted md:text-lead">{t.intro}</p>

        {cases.length > 0 ? (
          <ul
            aria-label={t.listLabel}
            className="mt-8 grid grid-cols-1 gap-6 border-t border-line pt-8 md:mt-stack md:grid-cols-2 md:pt-stack lg:grid-cols-3"
          >
            {cases.map((c) => (
              <li key={c.slug} className="flex">
                <WorkCard
                  title={c.name}
                  description={c.shortDescription}
                  href={`/work/${c.slug}/`}
                  image={c.cover}
                  imageAlt={c.coverAlt}
                  imageFit="contain"
                  meta={[c.role, c.year].filter(Boolean).join(" · ")}
                  tags={c.tags}
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8 border-t border-line pt-8 font-sans text-body text-ink-muted md:mt-stack md:pt-stack">
            {t.empty}
          </p>
        )}
      </section>
    </main>
  );
}
