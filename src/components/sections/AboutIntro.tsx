import Image from "next/image";
import portrait from "@/assets/portrait.jpg";
import ribbon from "@/assets/ribbon-vm.png";
import { name } from "@/content/home";
import type { AboutContent } from "@/content/about";
import { AboutOrbits } from "./AboutOrbits";
import "./AboutPage.css";

type AboutIntroProps = {
  /** Тексти поточної мови. */
  t: AboutContent;
};

/**
 * Секція `about-intro`: підпис, роль, ім'я, єдиний h1 сторінки й вступний абзац; поруч фото в тонкій
 * рамці (`border-line`, без тіней) з орбітами позаду й стрічкою VM у правому нижньому куті.
 * Від lg дві колонки (текст ліворуч, фото праворуч), нижче одна, фото над текстом.
 */
export function AboutIntro({ t }: AboutIntroProps) {
  const i = t.intro;
  return (
    <section
      id="about-intro"
      className="ab-intro relative scroll-mt-header overflow-hidden px-4 py-section md:px-gutter"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-x-8">
        <div className="ab-art order-first md:w-ribbon lg:order-last lg:col-span-5 lg:col-start-8 lg:w-full">
          <AboutOrbits />
          <div className="ab-photo relative z-10 aspect-portrait overflow-hidden border border-line">
            <Image
              src={portrait}
              alt={i.photoAlt}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, (min-width: 768px) 49vw, 100vw"
              className="object-cover object-top"
            />
          </div>
          <div className="ab-ribbon" aria-hidden="true">
            <Image src={ribbon} alt="" sizes="(min-width: 1024px) 28vw, 40vw" className="h-auto w-full" />
          </div>
        </div>

        <div className="ab-copy lg:col-span-6 lg:col-start-1">
          <p data-reveal className="ab-reveal font-sans text-caption uppercase tracking-widest text-ink-muted">
            {i.eyebrow}
          </p>
          <p
            data-reveal
            style={{ "--i": 1 } as React.CSSProperties}
            className="ab-reveal mt-2 font-sans text-caption uppercase tracking-widest text-ink-muted"
          >
            {i.role}
          </p>
          <p
            data-reveal
            style={{ "--i": 2 } as React.CSSProperties}
            className="ab-reveal mt-8 font-serif text-lead text-ink md:mt-stack"
          >
            {name}
          </p>
          <h1
            data-reveal
            style={{ "--i": 3 } as React.CSSProperties}
            className="ab-reveal ab-h1 mt-3 font-serif text-heading font-normal text-ink"
          >
            {i.title}
          </h1>
          <p
            data-reveal
            style={{ "--i": 4 } as React.CSSProperties}
            className="ab-reveal mt-6 font-sans text-body text-ink md:text-lead"
          >
            {i.text}
          </p>
        </div>
      </div>
    </section>
  );
}
