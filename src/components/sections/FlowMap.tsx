"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import "./FlowMap.css";

type Point = {
  /** Підпис проєкту (власна назва, однакова в обох мовах). */
  label: string;
  /** Радіус орбіти як частка ширини композиції (у відсотках). */
  radius: number;
  /** Початковий кут на орбіті в градусах (0 праворуч, від'ємний угору). */
  angle: number;
  /** Скільки градусів точка проходить від початкового кута в обидва боки. */
  sweep: number;
  /** Період одного повного руху туди й назад, секунди. */
  period: number;
  /** Підпис ліворуч від точки, щоб він не виходив за край композиції. */
  labelLeft?: boolean;
  /** Підпис під точкою по центру (шлях підходить до неї збоку й зверху). */
  labelBelow?: boolean;
};

// Порядок точок = порядок шляху: NORDA, RentFlow, Redesign.
const POINTS: Point[] = [
  { label: "NORDA", radius: 32, angle: -150, sweep: 18, period: 90 },
  { label: "RentFlow", radius: 20, angle: 20, sweep: 22, period: 70, labelBelow: true },
  { label: "Redesign", radius: 44, angle: -35, sweep: 18, period: 110, labelLeft: true },
];

const position = (p: Point, deg: number) => {
  const rad = (deg * Math.PI) / 180;
  return { x: 50 + p.radius * Math.cos(rad), y: 50 + p.radius * Math.sin(rad) };
};

/**
 * Декоративна «карта флоу» (aria-hidden): орбіти з одним центром і три окремі точки проєктів з підписами.
 * Точки повільно ходять по своїх орбітах, пунктирні орбіти обертаються, з'єднань між точками немає.
 * При prefers-reduced-motion усе нерухоме. Розмір задає батьківський блок.
 */
export function FlowMap() {
  const rootRef = useRef<HTMLDivElement>(null);
  const pointRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    root.classList.add("flow--motion");
    let visible = false;
    let frame = 0;

    const tick = (now: number) => {
      const t = now / 1000;
      POINTS.forEach((p, i) => {
        const deg = p.angle + p.sweep * Math.sin((2 * Math.PI * t) / p.period + i * 2);
        const c = position(p, deg);
        const el = pointRefs.current[i];
        if (el) {
          el.style.left = `${c.x}%`;
          el.style.top = `${c.y}%`;
        }
      });
      frame = visible ? requestAnimationFrame(tick) : 0;
    };

    // Рух лише поки композиція у вікні.
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !frame) frame = requestAnimationFrame(tick);
      },
      { threshold: 0.2 },
    );
    observer.observe(root);

    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      root.classList.remove("flow--motion");
    };
  }, []);

  const start = POINTS.map((p) => position(p, p.angle));

  return (
    <div ref={rootRef} className="flow relative aspect-square w-full" aria-hidden="true">
      <span className="flow__glow" />

      <span className="flow__orbit flow__orbit--1 border border-line rounded-full" />
      <span className="flow__orbit flow__orbit--2 border border-dashed border-line rounded-full" />
      <span className="flow__orbit flow__orbit--3 border border-line rounded-full" />
      <span className="flow__orbit flow__orbit--4 border border-dashed border-line rounded-full" />

      {POINTS.map((p, i) => (
        <span
          key={p.label}
          ref={(el) => {
            pointRefs.current[i] = el;
          }}
          className={`flow__point${p.labelLeft ? " flow__point--left" : ""}${p.labelBelow ? " flow__point--below" : ""}`}
          style={{ left: `${start[i].x}%`, top: `${start[i].y}%` } as CSSProperties}
        >
          <span className="flow__dot bg-accent" />
          <span className="flow__label font-sans text-caption uppercase tracking-widest">{p.label}</span>
        </span>
      ))}
    </div>
  );
}
