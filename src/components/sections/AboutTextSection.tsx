import "./AboutPage.css";

type AboutTextSectionProps = {
  /** id секції (`about-drive`, `about-can`). */
  id: string;
  title: string;
  text: string;
};

/**
 * Секція із заголовком і одним абзацом. Від lg сітка 12 колонок: заголовок у колонках 1–7, текст у
 * колонках 8–12, тих самих, де опис у рядках Work. Нижче lg одна колонка на всю ширину з полями.
 */
export function AboutTextSection({ id, title, text }: AboutTextSectionProps) {
  return (
    <section id={id} className="scroll-mt-header px-4 py-section md:px-gutter">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-x-8">
        <h2
          data-reveal
          className="ab-reveal font-serif text-lead font-normal text-ink lg:col-span-7"
        >
          {title}
        </h2>
        <p
          data-reveal
          style={{ "--i": 1 } as React.CSSProperties}
          className="ab-reveal font-sans text-body text-ink-muted md:text-lead lg:col-span-5 lg:col-start-8"
        >
          {text}
        </p>
      </div>
    </section>
  );
}
