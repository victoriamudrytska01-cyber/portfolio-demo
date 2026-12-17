import { Button } from "@/components/Button/Button";
import type { AboutContent } from "@/content/about";
import { SplitWords } from "@/lib/SplitWords";
import { AboutCtaOrbits } from "./AboutCtaOrbits";
import "./AboutPage.css";

type AboutCtaProps = {
  /** Тексти поточної мови. */
  t: AboutContent;
  /** Напис кнопки: той самий, що «Get in touch» на головній (`home.ts`, `touch`). */
  label: string;
};

/**
 * Секція `about-cta`: виділена панель (фон `surface`, рамка `border-line`, внутрішні відступи
 * `gutter`) із закликом (`text-heading` × 0,67 із балансом рядків, фраза в кінці курсивом `accent`)
 * і кнопкою-посиланням на `/contact` (`lg`, `withArrow`). Від lg заклик ліворуч (колонки 1–7), кнопка
 * праворуч по центру висоти; нижче lg панель на всю ширину контейнера, кнопка під текстом (на 375
 * на всю ширину). Орбіти й світіння лежать у правому нижньому куті панелі поверх її фону, але під
 * текстом і кнопкою (орбіти z-10, вміст z-20); панель задає розмір орбіт (cqw) і обрізає їх.
 */
export function AboutCta({ t, label }: AboutCtaProps) {
  const c = t.cta;
  return (
    <section id="about-cta" className="scroll-mt-header px-4 py-section md:px-gutter">
      <div className="ab-cta-panel relative overflow-hidden border border-line bg-surface p-gutter">
        <div className="relative z-20 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-x-8">
          <h2
            data-scroll="words"
            className="ab-cta-title text-balance font-serif text-heading font-normal text-ink lg:col-span-7"
          >
            <SplitWords text={c.before} />
            <em className="italic text-accent">
              <SplitWords text={c.accent} />
            </em>
            <SplitWords text={c.after} />
          </h2>
          <div
            data-reveal
            className="ab-cta lg:col-span-5 lg:col-start-8 lg:flex lg:justify-end"
          >
            <Button variant="primary" size="lg" withArrow href="/contact/">
              {label}
            </Button>
          </div>
        </div>
        <div className="ab-cta-orbits-layer">
          <AboutCtaOrbits />
        </div>
      </div>
    </section>
  );
}
