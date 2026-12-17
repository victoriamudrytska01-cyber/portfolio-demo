"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { home, Language } from "@/content/home";
import { SplitWords } from "@/lib/SplitWords";
import { FlowMap } from "./FlowMap";
import "./About.css";

type AboutProps = {
  /** Тексти поточної мови. */
  t: (typeof home)[Language];
};

/**
 * Секція «Про мене» (id `about`): підпис, заголовок, три абзаци, три факти і «карта флоу».
 * Стрічка прив'язана до секції: від lg стоїть праворуч і частково йде за її правий край (обрізає
 * сама секція), нижче lg лежить під текстом і не виходить за секцію.
 * Поява при прокрутці й легкий паралакс візуалу вимикаються при prefers-reduced-motion.
 */
export function About({ t }: AboutProps) {
  const ref = useRef<HTMLElement>(null);
  const a = t.aboutSection;

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Паралакс: зсув від -1 до 1 за положенням секції у вікні, CSS переводить його в зсув стрічки.
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const half = window.innerHeight / 2;
      const shift = (half - (rect.top + rect.height / 2)) / (half + rect.height / 2);
      section.style.setProperty("--about-shift", String(Math.max(-1, Math.min(1, shift))));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      className="about relative scroll-mt-header overflow-hidden px-4 py-section md:px-gutter"
    >
      <div className="relative">
        <div className="about__copy flex flex-col items-stretch">
          <p
            data-reveal
            className="font-sans text-caption uppercase tracking-widest text-ink-muted"
          >
            <span className="font-bold text-ink">{a.number}</span>
            <span className="px-2">/</span>
            {t.about}
          </p>

          <h2 data-scroll="words" className="about__title mt-8 font-serif text-heading font-normal text-ink md:mt-stack">
            <span className="block">
              <SplitWords text={a.title} />
            </span>
            <span className="block italic">
              <SplitWords text={a.italic} />
            </span>
          </h2>

          <div className="mt-8 flex flex-col gap-6 md:mt-stack">
            <p data-reveal className="font-sans text-body text-ink md:text-lead">
              {a.intro}
            </p>
            <p data-reveal className="font-sans text-body text-ink-muted">
              {a.projects}
            </p>
            <p data-reveal className="font-sans text-body text-ink-muted">
              {a.path}
            </p>
          </div>

          <dl
            data-reveal
            data-line
            className="mt-8 flex flex-col gap-6 border-t border-line pt-8 md:mt-stack md:grid md:grid-cols-3"
          >
            {a.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-2">
                <dt className="font-sans text-caption uppercase tracking-widest text-ink-muted">{fact.label}</dt>
                <dd className="font-serif text-body text-ink md:text-lead">{fact.value}</dd>
              </div>
            ))}
          </dl>

          {/* Посилання на сторінку /about: під рядком фактів, по лівому краю тексту секції. */}
          <p data-reveal className="mt-8 md:mt-stack">
            <Link
              href="/about/"
              className="inline-flex items-center gap-2 font-sans text-body text-ink underline decoration-line decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {a.moreLink}
              <svg
                aria-hidden="true"
                viewBox="0 0 22 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3 w-auto"
              >
                <path d="M1 6h19M15 1.5 20 6l-5 4.5" />
              </svg>
            </Link>
          </p>
        </div>
      </div>
      <div className="about__art" data-reveal="fade">
        <div className="about__art-box">
          <FlowMap />
        </div>
      </div>
    </section>
  );
}
