import { Button } from "@/components/Button/Button";
import type { AboutContent } from "@/content/about";
import { AboutCtaOrbits } from "./AboutCtaOrbits";
import "./AboutPage.css";

type AboutCtaProps = {
  /** Тексти поточної мови. */
  t: AboutContent;
  /** Напис кнопки: той самий, що «Get in touch» на головній (`home.ts`, `touch`). */
  label: string;
};

/**
 * Секція `about-cta`: заклик (`text-heading`) і кнопка-посилання на `/contact` (`lg`, `withArrow`).
 * Від lg текст у колонках 1–7 ліворуч, кнопка в колонках 8–12 по правому краю; нижче lg кнопка під
 * текстом. Позаду графіка в правому нижньому куті секції.
 */
export function AboutCta({ t, label }: AboutCtaProps) {
  return (
    <section
      id="about-cta"
      className="ab-cta-sec relative scroll-mt-header overflow-hidden px-4 py-section md:px-gutter"
    >
      <AboutCtaOrbits />
      <div className="relative z-10 grid grid-cols-1 gap-8 border-t border-line pt-8 md:pt-stack lg:grid-cols-12 lg:items-center lg:gap-x-8">
        <h2
          data-reveal
          className="ab-reveal ab-cta-title font-serif text-heading font-normal text-ink lg:col-span-7"
        >
          {t.cta.text}
        </h2>
        <div
          data-reveal
          style={{ "--i": 1 } as React.CSSProperties}
          className="ab-reveal ab-cta lg:col-span-5 lg:col-start-8 lg:flex lg:justify-end"
        >
          <Button variant="primary" size="lg" withArrow href="/contact">
            {label}
          </Button>
        </div>
      </div>
    </section>
  );
}
