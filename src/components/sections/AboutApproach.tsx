import type { AboutContent } from "@/content/about";
import { SplitWords } from "@/lib/SplitWords";
import { AboutApproachOrbits } from "./AboutApproachOrbits";
import { SectionLabel } from "./SectionLabel";
import "./AboutPage.css";

/**
 * Секція `about-approach` («03», об'єднані «Що мене рухає» і «Що можу робити»): підпис розділу
 * («03 / MY APPROACH», як на головній),
 * великий заголовок (колонки 1–8, виділене слово курсивом) і лінія під ним; нижче від lg дві
 * колонки з верхом на одній лінії: ліворуч (колонки 1–5) «What drives me» з абзацом і реченням
 * шрифтом із засічками під ним, праворуч (колонки 7–12) «What I can do» з трьома рядками між
 * тонкими лініями. На 768 і 375 одна колонка. Позаду тиха графіка (дуги з крапкою праворуч угорі й ліворуч унизу).
 */
export function AboutApproach({ t }: { t: AboutContent }) {
  const a = t.approach;
  return (
    <section
      id="about-approach"
      className="ab-approach relative scroll-mt-header overflow-hidden px-4 py-section md:px-gutter"
    >
      <AboutApproachOrbits />
      <div className="relative z-10">
        <SectionLabel number={a.number} label={a.title} />

        <div className="mt-8 md:mt-stack lg:grid lg:grid-cols-12 lg:gap-x-8">
          <h3
            data-scroll="words"
            className="ab-approach-title font-serif text-heading font-normal text-ink lg:col-span-8"
          >
            <SplitWords text={a.heading.before} />
            <span className="lg:block">
              <em className="italic">
                <SplitWords text={a.heading.accent} />
              </em>
              <SplitWords text={a.heading.after} />
            </span>
          </h3>
        </div>

        <div data-line className="mt-8 border-t border-line pt-8 md:mt-stack md:pt-stack lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-8">
          <div data-reveal className="lg:col-span-5">
            <p className="font-sans text-caption uppercase tracking-widest text-ink-muted">{a.driveLabel}</p>
            <p className="mt-4 font-sans text-body text-ink-muted md:text-lead lg:w-7/8">{a.driveText}</p>
            <p className="mt-8 font-serif text-lead text-ink">{a.driveNote}</p>
          </div>

          <div className="max-lg:mt-8 lg:col-span-6 lg:col-start-7">
            <p data-reveal className="font-sans text-caption uppercase tracking-widest text-ink-muted">{a.canLabel}</p>
            <ul className="mt-4">
              {a.items.map((item, index) => (
                <li key={index} data-reveal data-line className="flex items-baseline gap-6 border-t border-line py-6">
                  <span className="w-8 shrink-0 font-serif text-lead italic text-accent">{item.number}</span>
                  <div>
                    <p className="ab-ap-title font-serif text-lead text-ink">{item.title}</p>
                    <p className="mt-2 font-sans text-body text-ink-muted">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
