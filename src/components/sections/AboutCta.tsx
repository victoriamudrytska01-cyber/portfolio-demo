import { Button } from "@/components/Button/Button";
import type { AboutContent } from "@/content/about";
import "./AboutPage.css";

type AboutCtaProps = {
  /** Тексти поточної мови. */
  t: AboutContent;
  /** Напис кнопки: той самий, що «Get in touch» на головній (`home.ts`, `touch`). */
  label: string;
};

/**
 * Секція `about-cta`: заклик і кнопка-посилання на `/contact`. Від lg текст у колонках 1–7, кнопка
 * в колонках 8–12; нижче одна колонка.
 */
export function AboutCta({ t, label }: AboutCtaProps) {
  return (
    <section id="about-cta" className="scroll-mt-header px-4 py-section md:px-gutter">
      <div className="grid grid-cols-1 gap-8 border-t border-line pt-8 md:pt-stack lg:grid-cols-12 lg:items-center lg:gap-x-8">
        <h2
          data-reveal
          className="ab-reveal font-serif text-lead font-normal text-ink lg:col-span-7"
        >
          {t.cta.text}
        </h2>
        <div
          data-reveal
          style={{ "--i": 1 } as React.CSSProperties}
          className="ab-reveal ab-cta lg:col-span-5 lg:col-start-8"
        >
          <Button variant="primary" size="lg" withArrow href="/contact">
            {label}
          </Button>
        </div>
      </div>
    </section>
  );
}
