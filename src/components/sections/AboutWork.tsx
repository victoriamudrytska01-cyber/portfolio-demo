import type { AboutContent } from "@/content/about";
import "./AboutPage.css";

/**
 * Секція `about-work`: заголовок і три рядки-проєкти між тонкими лініями (стиль рядків Work, без
 * номерів, підписів і посилань). Від lg subgrid 12 колонок: назва в колонках 1–7, опис у 8–12.
 */
export function AboutWork({ t }: { t: AboutContent }) {
  const w = t.work;
  return (
    <section id="about-work" className="scroll-mt-header px-4 py-section md:px-gutter">
      <h2 data-reveal className="ab-reveal font-serif text-lead font-normal text-ink">
        {w.title}
      </h2>

      <ul className="ab-list mt-8 grid auto-rows-fr md:mt-stack">
        {w.projects.map((project, index) => (
          <li
            key={index}
            data-reveal
            style={{ "--i": index + 1 } as React.CSSProperties}
            className="ab-reveal ab-row border-t border-line lg:col-span-full lg:grid lg:grid-cols-subgrid"
          >
            <div className="ab-row__inner grid grid-cols-1 gap-4 py-8 md:py-stack lg:col-span-full lg:grid-cols-subgrid lg:items-baseline lg:gap-x-8">
              <h3 className="ab-row__name font-serif text-lead font-normal lg:col-span-7">{project.name}</h3>
              <p className="font-sans text-body text-ink-muted md:text-lead lg:col-span-5">{project.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
