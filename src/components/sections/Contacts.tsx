"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import type { home, Language } from "@/content/home";
import { ContactForm } from "./ContactForm";
import { ContactOrbits } from "./ContactOrbits";
import "./Contacts.css";

type ContactsProps = {
  /** Тексти поточної мови. */
  t: (typeof home)[Language];
  /** Поточна мова: сервер бере з неї тексти помилок. */
  language: Language;
};

/**
 * Секція «Контакти» (id `contacts`): підпис, заголовок і рядок ліворуч (пошти тут немає, вона у
 * футері), форма праворуч (нижче lg форма під текстом). Сама форма (перевірка, пастка для ботів,
 * відправка через Server Action `sendContact`) лежить у `ContactForm` і спільна зі сторінкою
 * `/contact`. Поява при прокрутці, як в інших секціях, вимикається при prefers-reduced-motion.
 */
export function Contacts({ t, language }: ContactsProps) {
  const ref = useRef<HTMLElement>(null);
  const c = t.contactSection;

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    section.classList.add("contacts--motion");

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

    // Паралакс орбіт: зсув від -1 до 1 за положенням секції у вікні, CSS переводить його в зсув.
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const half = window.innerHeight / 2;
      const shift = (half - (rect.top + rect.height / 2)) / (half + rect.height / 2);
      section.style.setProperty("--contacts-shift", String(Math.max(-1, Math.min(1, shift))));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      section.classList.remove("contacts--motion");
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const delay = (i: number) => ({ "--i": i }) as CSSProperties;

  return (
    <section
      id="contacts"
      ref={ref}
      className="contacts scroll-mt-header px-4 py-section md:px-gutter"
    >
      <p
        data-reveal
        className="contacts__reveal font-sans text-caption uppercase tracking-widest text-ink-muted"
      >
        <span className="font-bold text-ink">{c.number}</span>
        <span className="px-2">/</span>
        {c.label}
      </p>

      <div className="contacts__grid mt-8 grid grid-cols-1 gap-8 border-t border-line pt-8 md:mt-stack md:pt-stack lg:grid-cols-2 lg:gap-x-stack">
        <div className="flex flex-col">
          <h2
            data-reveal
            style={delay(1)}
            className="contacts__reveal contacts__title font-serif text-heading font-normal text-ink lg:text-display"
          >
            <span className="block">{c.title}</span>
            <span className="block italic">{c.italic}</span>
          </h2>
          <p
            data-reveal
            style={delay(2)}
            className="contacts__reveal mt-8 max-w-lead font-sans lg:mt-stack text-body text-ink-muted md:text-lead"
          >
            {c.text}
          </p>
          <ContactOrbits />
        </div>

        <div className="flex flex-col">
          <ContactForm
            t={t}
            language={language}
            revealIndex={2}
            className="contacts__reveal relative flex flex-col gap-6"
          />
          {/* Посилання на сторінку /contact: під формою й рядком про час відповіді, по лівому краю форми. */}
          <p data-reveal style={delay(3)} className="contacts__reveal mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-sans text-body text-ink underline decoration-line decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {c.allLink}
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
    </section>
  );
}
