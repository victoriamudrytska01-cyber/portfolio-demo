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
 * рамці (`border-line`, без тіней) з орбітами позаду. Бічні поля `px-gutter`, як в інших секціях
 * сторінки, тож лівий край тексту й правий край фото збігаються з їхніми межами. Від lg сітка
 * 12 колонок: текст у колонках 1–7, фото у колонках 8–12 (пропорція 4:5, обличчя не обрізається),
 * верх тексту на одному рівні з верхом фото. Нижче lg одна колонка, фото над текстом.
 */
export function AboutIntro({ t }: AboutIntroProps) {
  const i = t.intro;
  const delay = (n: number) => ({ "--i": n }) as React.CSSProperties;
  return (
    <section
      id="about-intro"
      className="ab-intro relative scroll-mt-header overflow-hidden px-4 pb-stack pt-stack md:px-gutter"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-x-8">
        <div className="ab-art order-first md:w-ribbon lg:order-last lg:col-span-5 lg:col-start-8 lg:w-7/8 lg:justify-self-end">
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
        </div>

        <div className="ab-copy lg:col-span-7 lg:col-start-1 lg:pt-3">
          <p
            data-reveal
            className="ab-reveal ab-role font-sans text-caption uppercase tracking-widest text-ink-muted"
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
            className="ab-reveal ab-lead mt-6 font-sans text-body text-ink md:text-lead"
          >
            {i.text}
          </p>
        </div>
      </div>
    </section>
  );
}
