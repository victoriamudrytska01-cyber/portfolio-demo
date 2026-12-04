import "./ContactOrbits.css";

/**
 * Декоративні орбіти секції «Контакти» (aria-hidden): кілька тонких концентричних дуг із центром
 * у нижньому лівому куті секції (їх обрізає секція), м'яке світіння позаду й одна маленька точка,
 * що дуже повільно ходить по дузі. Розмір і рух задає ContactOrbits.css, паралакс ставить Contacts.
 */
export function ContactOrbits() {
  return (
    <div className="orbits" aria-hidden="true">
      <span className="orbits__glow" />
      <span className="orbits__arc orbits__arc--1 border border-line rounded-full" />
      <span className="orbits__arc orbits__arc--2 border border-dashed border-line rounded-full" />
      <span className="orbits__arc orbits__arc--3 border border-line rounded-full" />
      <span className="orbits__arc orbits__arc--4 border border-dashed border-line rounded-full" />
      <span className="orbits__arm">
        <span className="orbits__dot bg-accent" />
      </span>
    </div>
  );
}
