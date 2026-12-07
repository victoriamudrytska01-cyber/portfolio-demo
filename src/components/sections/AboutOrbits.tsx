import "./AboutPage.css";

/**
 * Орбіти навколо фото на сторінці «Про мене» (aria-hidden): ті самі концентричні дуги й крапка
 * `accent`, що й у секції «Контакти» (без світіння: секція його б різко обрізала), з центром у правому нижньому куті фото. Лежать позаду
 * фото, тож не можуть накрити обличчя. Розмір рахується від ширини фото (cqw), рух лише коли дозволений.
 */
export function AboutOrbits() {
  return (
    <div className="ab-orbits" aria-hidden="true">
      <span className="ab-orbits__arc ab-orbits__arc--1 border border-line rounded-full" />
      <span className="ab-orbits__arc ab-orbits__arc--2 border border-dashed border-line rounded-full" />
      <span className="ab-orbits__arc ab-orbits__arc--3 border border-line rounded-full" />
      <span className="ab-orbits__arc ab-orbits__arc--4 border border-dashed border-line rounded-full" />
      <span className="ab-orbits__arm">
        <span className="ab-orbits__dot bg-accent" />
      </span>
    </div>
  );
}
