import type { AboutContent } from "@/content/about";
import { AboutFactsOrbits } from "./AboutFactsOrbits";
import "./AboutPage.css";

/**
 * Секція `about-facts` («04»): підпис розділу («04», заголовок, тонка лінія до правого краю) і
 * чотири широкі рядки між тонкими лініями `border-line`. Від lg в рядку (сітка 12 колонок, по центру
 * висоти): курсивний номер (колонка 1), слово із засічками (колонки 2–5) і опис (колонки 6–12, однаковий
 * лівий край у всіх рядках); нижче lg слово й опис один під одним.
 * Наведення й фокус на рядку: легкий градієнт фону й лінія `accent` під словом. Рядки не клікабельні.
 * Нижнього відступу секція не має: проміжок до заклику дає верхній відступ `section` секції
 * `about-cta`. Позаду тиха графіка внизу праворуч.
 */
export function AboutFacts({ t }: { t: AboutContent }) {
  const f = t.facts;
  return (
    <section
      id="about-facts"
      className="ab-facts relative scroll-mt-header overflow-hidden px-4 pt-section md:px-gutter"
    >
      <AboutFactsOrbits />
      <div className="relative z-10">
        <div data-reveal className="ab-reveal flex items-center gap-4">
          <span className="font-serif text-lead italic text-accent">{f.number}</span>
          <h2 className="font-serif text-lead font-normal text-ink">{f.title}</h2>
          <span aria-hidden="true" className="flex-1 border-t border-line" />
        </div>

        <ul className="mt-8 border-b border-line md:mt-stack">
          {f.items.map((item, index) => (
            <li
              key={index}
              data-reveal
              style={{ "--i": index + 1 } as React.CSSProperties}
              className="ab-reveal ab-fact border-t border-line"
            >
              <div className="ab-fact__row grid grid-cols-1 gap-3 py-8 lg:grid-cols-12 lg:items-center lg:gap-x-8">
                <span className="font-serif text-lead italic text-accent lg:col-span-1">{item.number}</span>
                <h3 className="ab-fact__word font-serif text-heading font-normal text-ink lg:col-span-4">
                  {item.word}
                </h3>
                <p className="ab-fact__text font-sans text-body md:text-lead lg:col-span-7">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
