import type { AboutContent } from "@/content/about";
import "./AboutPage.css";

/**
 * Секція `about-facts`: заголовок і чотири факти з номерами 01–04. Сітка 2×2 від md, на 375 px одна
 * колонка. Номер: дрібна типографічна деталь (курсив із засічками, `ink-muted`).
 */
export function AboutFacts({ t }: { t: AboutContent }) {
  const f = t.facts;
  return (
    <section id="about-facts" className="scroll-mt-header px-4 py-section md:px-gutter">
      <h2 data-reveal className="ab-reveal font-serif text-lead font-normal text-ink">
        {f.title}
      </h2>

      <ul className="mt-8 grid grid-cols-1 gap-8 md:mt-stack md:grid-cols-2">
        {f.items.map((item, index) => (
          <li
            key={item.number}
            data-reveal
            style={{ "--i": index + 1 } as React.CSSProperties}
            className="ab-reveal border-t border-line pt-6"
          >
            <span className="font-serif text-lead italic text-ink-muted">{item.number}</span>
            <p className="mt-3 font-sans text-body text-ink-muted md:text-lead">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
