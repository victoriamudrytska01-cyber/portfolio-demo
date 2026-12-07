import "./AboutPage.css";

/**
 * Графіка за заклином (aria-hidden), у мові ContactOrbits: чотири концентричні дуги (дві суцільні,
 * дві пунктирні) з центром у правому нижньому куті секції, одна крапка `accent` на дузі, краї
 * плавно згасають (маска). Світіння `glow` лежить повністю всередині секції, тож різкого обрізу
 * немає. Радіуси менші за відстань до кнопки й тексту, тож вони їх не зачіпають. Від lg.
 */
export function AboutCtaOrbits() {
  return (
    <div className="ab-corbits" aria-hidden="true">
      <span className="ab-corbits__glow" />
      <div className="ab-corbits__box">
        <span className="ab-corbits__arc ab-corbits__arc--1 border border-line rounded-full" />
        <span className="ab-corbits__arc ab-corbits__arc--2 border border-dashed border-line rounded-full" />
        <span className="ab-corbits__arc ab-corbits__arc--3 border border-line rounded-full" />
        <span className="ab-corbits__arc ab-corbits__arc--4 border border-dashed border-line rounded-full" />
        <span className="ab-corbits__arm">
          <span className="ab-corbits__dot bg-accent" />
        </span>
      </div>
    </div>
  );
}
