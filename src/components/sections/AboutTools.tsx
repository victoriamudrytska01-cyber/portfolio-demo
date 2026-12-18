import type { AboutContent } from "@/content/about";
import { SectionLabel } from "./SectionLabel";

/**
 * Секція `about-tools` («05»): підпис розділу, заголовок і список інструментів між тонкими лініями
 * `border-line`. Від lg в рядку: курсивний номер (колонка 1), назва із засічками (колонки 2–5) і
 * опис (колонки 6–12); нижче lg один під одним. Поява при прокрутці через `data-reveal` і `data-line`
 * (хук `useScrollReveal` в `AboutScreen`), без власного руху. Нижнього відступу немає: проміжок
 * до заклику дає верхній відступ `section` секції `about-cta`.
 */
export function AboutTools({ t }: { t: AboutContent }) {
  const tools = t.tools;
  return (
    <section id="about-tools" className="relative scroll-mt-header px-4 pt-section md:px-gutter">
      <SectionLabel number={tools.number} label={tools.title} />

      <ul className="mt-8 border-b border-line md:mt-stack">
        {tools.items.map((item, index) => (
          <li key={index} data-reveal data-line className="border-t border-line">
            <div className="grid grid-cols-1 gap-3 py-6 lg:grid-cols-12 lg:items-baseline lg:gap-x-8">
              <span className="font-serif text-lead italic text-accent lg:col-span-1">{item.number}</span>
              <h3 className="font-serif text-lead font-normal text-ink lg:col-span-4">{item.name}</h3>
              <p className="font-sans text-body text-ink-muted lg:col-span-7">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
