"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { Button } from "@/components/Button/Button";
import { FormField } from "@/components/FormField/FormField";
import type { home, Language } from "@/content/home";
import { ContactOrbits } from "./ContactOrbits";
import "./Contacts.css";

type ContactsProps = {
  /** Тексти поточної мови. */
  t: (typeof home)[Language];
};

/**
 * Секція «Контакти» (id `contacts`): підпис, заголовок, рядок і пошта ліворуч, форма праворуч
 * (нижче lg форма під текстом). Форма поки не працює: без відправлення й перевірки, кнопка без дії.
 * Поява при прокрутці, як в інших секціях, вимикається при prefers-reduced-motion.
 */
export function Contacts({ t }: ContactsProps) {
  const ref = useRef<HTMLElement>(null);
  const c = t.contactSection;
  const f = c.form;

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
            className="contacts__reveal mt-6 max-w-lead font-sans text-body text-ink-muted md:text-lead"
          >
            {c.text}
          </p>
          <p data-reveal style={delay(3)} className="contacts__reveal mt-4 font-sans text-body md:text-lead">
            <a href={`mailto:${c.email}`} className="contacts__mail text-ink">
              {c.email}
            </a>
          </p>
          <ContactOrbits />
        </div>

        <form
          data-reveal
          style={delay(2)}
          // Відправлення поки не підключене: Enter у полі не перезавантажує сторінку.
          onSubmit={(event) => event.preventDefault()}
          className="contacts__reveal flex flex-col gap-6"
        >
          <FormField label={f.name.label} name="name" autoComplete="name" placeholder={f.name.placeholder} />
          <FormField
            label={f.email.label}
            name="email"
            type="email"
            autoComplete="email"
            placeholder={f.email.placeholder}
          />
          <FormField
            label={f.message.label}
            name="message"
            multiline
            maxLength={1000}
            placeholder={f.message.placeholder}
            hint={f.message.hint}
          />
          <div className="flex flex-col gap-4">
            <Button variant="primary" size="lg" withArrow arrowAtEdge fullWidth>
              {f.send}
            </Button>
            <p className="font-sans text-caption text-ink-muted">{f.reply}</p>
          </div>
        </form>
      </div>
    </section>
  );
}
