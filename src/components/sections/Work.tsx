"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import type { home, Language } from "@/content/home";
import "./Work.css";

type WorkProps = {
  /** Тексти поточної мови. */
  t: (typeof home)[Language];
};

/**
 * Секція «Спеціалізація» (id `work`; пункт меню «Work» веде на сторінку /work, а не на цю секцію): підпис, заголовок і два рядки
 * напрямків між тонкими лініями. Рядки не є посиланнями. Поява при прокрутці, як у «Про мене»,
 * вимикається при prefers-reduced-motion.
 */
export function Work({ t }: WorkProps) {
  const ref = useRef<HTMLElement>(null);
  const w = t.workSection;

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    section.classList.add("work--motion");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 },
    );
    section.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));

    return () => {
      section.classList.remove("work--motion");
      observer.disconnect();
    };
  }, []);

  const delay = (i: number) => ({ "--i": i }) as CSSProperties;

  return (
    <section id="work" ref={ref} className="work scroll-mt-header px-4 py-section md:px-gutter">
      <p
        data-reveal
        className="work__reveal font-sans text-caption uppercase tracking-widest text-ink-muted"
      >
        <span className="font-bold text-ink">{w.number}</span>
        <span className="px-2">/</span>
        {w.label}
      </p>

      <h2
        data-reveal
        style={delay(1)}
        className="work__reveal work__title mt-8 font-serif text-heading font-normal text-ink md:mt-stack"
      >
        <span className="block">{w.title}</span>
        <span className="block italic">{w.italic}</span>
      </h2>

      <ul className="work__list mt-8 grid auto-rows-fr md:mt-stack">
        {w.rows.map((row, i) => (
          <li
            key={row.number}
            data-reveal
            style={delay(i + 2)}
            className="work__reveal work__row border-t border-line lg:col-span-full lg:grid lg:grid-cols-subgrid"
          >
            <div className="work__row-inner grid grid-cols-1 gap-4 py-8 md:py-stack lg:col-span-full lg:grid-cols-subgrid lg:items-baseline lg:gap-x-8">
              <span className="font-serif text-lead italic text-ink-muted lg:col-span-1">{row.number}</span>
              <div className="flex flex-col gap-3 lg:col-span-6">
                <h3 className="work__name font-serif text-heading font-normal">
                  {row.title}
                  {row.italic && <span className="italic">{row.italic}</span>}
                </h3>
                <p className="font-sans text-caption uppercase tracking-widest text-ink-muted">{row.tags}</p>
              </div>
              <p className="font-sans text-body text-ink-muted md:text-lead lg:col-span-5">{row.text}</p>
            </div>
          </li>
        ))}
      </ul>

      <p
        data-reveal
        style={delay(4)}
        className="work__reveal border-t border-line pt-8 font-sans text-body text-ink-muted md:text-lead"
      >
        {w.footer}
      </p>
    </section>
  );
}
