import "./AboutPage.css";

/**
 * Тиха графіка за секцією «Мій підхід» (aria-hidden, від lg): дуги з однією крапкою `accent`
 * праворуч угорі (центр за верхнім правим кутом) і ліворуч унизу (центр за нижнім лівим кутом).
 * Колір `line`, приглушено, лежить позаду тексту й не накриває його.
 */
export function AboutApproachOrbits() {
  return (
    <div className="ab-aorb" aria-hidden="true">
      <span className="ab-aorb__arc ab-aorb__arc--tr ab-aorb__arc--tr1 border border-line rounded-full" />
      <span className="ab-aorb__arc ab-aorb__arc--tr ab-aorb__arc--tr2 border border-dashed border-line rounded-full" />
      <span className="ab-aorb__dot ab-aorb__dot--tr bg-accent" />
      <span className="ab-aorb__arc ab-aorb__arc--bl ab-aorb__arc--bl1 border border-line rounded-full" />
      <span className="ab-aorb__arc ab-aorb__arc--bl ab-aorb__arc--bl2 border border-dashed border-line rounded-full" />
      <span className="ab-aorb__dot ab-aorb__dot--bl bg-accent" />
    </div>
  );
}
