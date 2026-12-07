import Image from "next/image";
import portrait from "@/assets/portrait.jpg";
import { name } from "@/content/home";
import type { AboutContent } from "@/content/about";
import { AboutOrbits } from "./AboutOrbits";
import "./AboutPage.css";

type AboutIntroProps = {
  /** Тексти поточної мови. */
  t: AboutContent;
};

/**
 * Секція `about-intro`: роль, ім'я, єдиний h1 сторінки й вступний абзац; поруч фото в тонкій
 * рамці (`border-line`, без тіней) з орбітами позаду. Від lg текст (колонки 1–8) і фото (колонки
 * 9–12) стоять поруч, верх тексту на одному рівні з верхом фото; нижче lg одна колонка, фото над
 * текстом.
 */
export function AboutIntro({ t }: AboutIntroProps) {
  const i = t.intro;
  const delay = (n: number) => ({ "--i": n }) as React.CSSProperties;
  return (
    <section
      id="about-intro"
      className="ab-intro relative scroll-mt-header overflow-hidden px-4 py-section md:px-gutter"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-x-8">
        <div className="ab-art order-first md:w-ribbon lg:order-last lg:col-span-4 lg:col-start-9 lg:w-full">
          <AboutOrbits />
          <div className="ab-photo relative z-10 aspect-portrait overflow-hidden border border-line">
            <Image
              src={portrait}
              alt={i.photoAlt}
              fill
              priority
              sizes="(min-width: 1024px) 32vw, (min-width: 768px) 49vw, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>

        <div className="ab-copy lg:col-span-8 lg:col-start-1">
          <p
            data-reveal
            className="ab-reveal font-sans text-caption uppercase tracking-widest text-ink-muted"
          >
            {i.role}
          </p>
          <p
            data-reveal
            style={delay(1)}
            className="ab-reveal ab-name mt-4 font-serif text-heading italic text-ink"
          >
            {name}
          </p>
          <h1
            data-reveal
            style={delay(2)}
            className="ab-reveal ab-h1 mt-3 font-serif text-heading font-normal text-ink"
          >
            {i.title}
          </h1>
          <p
            data-reveal
            style={delay(3)}
            className="ab-reveal mt-6 max-w-lead font-sans text-body text-ink md:text-lead"
          >
            {i.text}
          </p>
        </div>
      </div>
    </section>
  );
}
