import "./WorkPage.css";

// Кола з рівними відстанями: тонке суцільне, пунктирне, товстіше суцільне, зовнішнє пунктирне.
// Пунктирні (2 і 4) повільно обертаються.
const rings = [
  "border border-line",
  "border border-dashed border-line",
  "border-2 border-line",
  "border border-dashed border-line",
];

/**
 * Теплe світіння й чотири концентричні кола орбіти (стилі `wo-glow` і `wo-ring` у WorkPage.css:
 * пунктирні кола 2 і 4 повільно обертаються, рух вимикається при prefers-reduced-motion). Спільне
 * для орбіти на /work (`WorkOrbit`) і декору на сторінці кейсу (`CaseScreen`). Лише розмітка, без
 * стану: батьківський блок має бути квадратним і `position: relative`, з класом `wo`.
 */
export function OrbitRings() {
  return (
    <>
      <span aria-hidden="true" className="wo-glow" />
      {rings.map((style, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`wo-ring wo-ring--${i + 1} rounded-full ${style}`}
        />
      ))}
    </>
  );
}
