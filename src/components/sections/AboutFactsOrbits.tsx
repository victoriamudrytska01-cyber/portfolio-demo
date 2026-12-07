import "./AboutPage.css";

/**
 * Дуже тиха графіка за блоком фактів (aria-hidden, від lg), у мові ContactOrbits: дві дуги
 * (суцільна й пунктирна, колір `line`) з центром за нижнім правим кутом секції й одна крапка
 * `accent` у порожній смузі бічного поля праворуч від тексту. Лежить позаду тексту й не накриває його.
 */
export function AboutFactsOrbits() {
  return (
    <div className="ab-forbits" aria-hidden="true">
      <span className="ab-forbits__arc ab-forbits__arc--1 border border-line rounded-full" />
      <span className="ab-forbits__arc ab-forbits__arc--2 border border-dashed border-line rounded-full" />
      <span className="ab-forbits__dot bg-accent" />
    </div>
  );
}
