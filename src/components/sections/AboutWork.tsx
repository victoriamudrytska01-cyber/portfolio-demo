import type { AboutContent } from "@/content/about";
import "./AboutPage.css";

/**
 * Секція `about-work`: підпис розділу («02», заголовок, тонка лінія на решту ширини) і три картки
 * проєктів у ряд (від lg три рівні колонки з відступом `gutter`, на 768 дві з третьою на всю
 * ширину, на 375 одна). Картка: рамка `border-line`, фон `surface`, однакова висота, зверху вниз
 * номер, назва, тип, опис, унизу лінія й теги. Позаду тексту графіка (коло, пунктирне коло, крапка
 * `accent` із світінням), кожна картка зі своїм положенням. Картки не клікабельні.
 */
export function AboutWork({ t }: { t: AboutContent }) {
  const w = t.work;
  return (
    <section id="about-work" className="scroll-mt-header px-4 py-section md:px-gutter">
      <div data-reveal className="ab-reveal flex items-center gap-4">
        <span className="font-serif text-lead italic text-accent">{w.number}</span>
        <h2 className="font-serif text-lead font-normal text-ink">{w.title}</h2>
        <span aria-hidden="true" className="flex-1 border-t border-line" />
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-gutter md:mt-stack md:grid-cols-2 lg:grid-cols-3">
        {w.projects.map((project, index) => {
          return (
            <li
              key={index}
              data-reveal
              style={{ "--i": index + 1 } as React.CSSProperties}
              className={`ab-reveal flex ${index === 2 ? "md:col-span-2 lg:col-span-1" : ""}`}
            >
              <div
                className={`ab-card ab-card--${index + 1} relative flex w-full flex-col overflow-hidden border border-line bg-surface p-6 md:p-8`}
              >
                <span className="ab-card__art" aria-hidden="true">
                  <span className="ab-card__circle border border-line rounded-full" />
                  <span className="ab-card__circle ab-card__circle--2 border border-dashed border-line rounded-full" />
                  <span className="ab-card__glow" />
                  <span className="ab-card__dot bg-accent" />
                </span>

                <span className="ab-card__num relative z-10 font-serif text-display italic text-line">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="ab-card__name relative z-10 mt-8 font-serif text-heading font-normal text-ink lg:mt-2">
                  {project.name}
                </h3>
                <p className="ab-card__kind relative z-10 mt-3 font-sans text-caption uppercase tracking-widest text-ink-muted">
                  {project.kind}
                </p>
                <p className="relative z-10 mb-8 mt-4 font-sans text-body text-ink-muted md:text-lead">
                  {project.text}
                </p>
                <div className="relative z-10 mt-auto border-t border-line pt-4">
                  <p className="ab-card__tags font-sans text-caption uppercase tracking-widest text-ink-muted">
                    {project.tags.join(" · ")}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
