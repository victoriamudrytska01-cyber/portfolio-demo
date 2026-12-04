import "./ContactOrbits.css";

/**
 * Декоративні орбіти секції «Контакти» (aria-hidden): стоять унизу лівої колонки під поштою, у
 * власному блоці, який займає вільне місце колонки й обрізає все, що виходить за нього. Тонкі
 * концентричні дуги з центром у нижньому лівому куті блоку, м'яке світіння позаду й одна
 * маленька точка, що дуже повільно ходить по дузі. Радіус рахується від розмірів блоку (cqh, cqw),
 * тож дуги й точка не можуть зайти на текст. Рух і розмір: ContactOrbits.css, паралакс ставить Contacts.
 */
export function ContactOrbits() {
  return (
    <div className="orbits" aria-hidden="true">
      <div className="orbits__inner">
        <span className="orbits__glow" />
        <span className="orbits__arc orbits__arc--1 border border-line rounded-full" />
        <span className="orbits__arc orbits__arc--2 border border-dashed border-line rounded-full" />
        <span className="orbits__arc orbits__arc--3 border border-line rounded-full" />
        <span className="orbits__arc orbits__arc--4 border border-dashed border-line rounded-full" />
        <span className="orbits__arm">
          <span className="orbits__dot bg-accent" />
        </span>
      </div>
    </div>
  );
}
