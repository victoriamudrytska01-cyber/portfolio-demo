import "./AboutPage.css";

type SectionLabelProps = {
  /** Номер секції («02»): жирний, колір `ink`. */
  number: string;
  /** Назва секції; великі літери дає CSS. */
  label: string;
};

/**
 * Підпис секції в тому самому стилі, що «02 / EXPERTISE» на головній (секція Work): жирний номер,
 * скісна риска, назва великими літерами з розрядкою, `font-sans text-caption`, колір `ink-muted`,
 * без лінії-розділювача. Це заголовок другого рівня (`h2`) секції, поява через `data-reveal`.
 */
export function SectionLabel({ number, label }: SectionLabelProps) {
  return (
    <h2
      data-reveal
      className="ab-reveal font-sans text-caption font-normal uppercase tracking-widest text-ink-muted"
    >
      <span className="font-bold text-ink">{number}</span>
      <span className="px-2">/</span>
      {label}
    </h2>
  );
}
