"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Logo } from "@/components/Logo/Logo";
import { contact, linkedinUrl } from "@/content/contact";
import { name, type home, type Language } from "@/content/home";
import "./Footer.css";

type FooterProps = {
  /** Тексти поточної мови. */
  t: (typeof home)[Language];
};

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";
const quietLink = `footer__link cursor-pointer font-sans text-ink-muted underline decoration-1 underline-offset-4 ${focusRing}`;

/**
 * Футер (id `footer`): від lg один рядок із двох блоків по краях (ліворуч знак VM, роль, копірайт;
 * праворуч пошта, посилання, кругла кнопка «Back to top»), блок, що не вміщається, переходить у другий ряд; нижче lg колонка. Зверху тонка лінія. Поява при
 * прокрутці, як в інших секціях, вимикається при prefers-reduced-motion. Обгортка й бічні поля
 * такі самі, як у Work і Contacts.
 */
export function Footer({ t }: FooterProps) {
  const ref = useRef<HTMLElement>(null);
  const f = t.footerSection;
  const li = contact[t.htmlLang === "uk" ? "UA" : "EN"];

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    section.classList.add("footer--motion");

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
      section.classList.remove("footer--motion");
      observer.disconnect();
    };
  }, []);

  return (
    <footer
      id="footer"
      ref={ref}
      className="footer scroll-mt-header border-t border-line px-4 py-6 md:px-gutter md:py-8"
    >
      <div
        data-reveal
        className="footer__reveal flex flex-col items-start gap-6 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between"
      >
        {/* Нижче lg група «розчиняється» (contents), і елементи йдуть однією колонкою за order. */}
        <div className="contents lg:flex lg:items-center lg:gap-4">
          <div className="flex items-center gap-4">
            <Logo showName={false} tone="footer" href="/#top" name={name} label={name} />
            <span className="font-sans text-small uppercase tracking-widest text-ink-muted">
              {t.role}
            </span>
          </div>
          <p className="order-1 font-sans text-small text-ink-muted lg:order-none">{f.copyright}</p>
        </div>

        <div className="contents lg:flex lg:items-center lg:gap-6">
          <a href={`mailto:${t.contactSection.email}`} className={`${quietLink} text-small`}>
            {t.contactSection.email}
          </a>

          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={li.linkedinLabel}
            className={`${quietLink} text-small`}
          >
            {li.linkedin}
          </a>

          <nav aria-label={f.navLabel}>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {f.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={`${quietLink} text-small`}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href="#top"
            className={`footer__top order-2 inline-flex cursor-pointer items-center gap-3 font-sans text-small text-ink-muted lg:order-none ${focusRing}`}
          >
            <span className="footer__circle flex size-button-md-h shrink-0 items-center justify-center border border-ink-muted">
              <svg
                className="footer__arrow h-4 w-2"
                viewBox="0 0 12 22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M6 21V2M1 7l5-5 5 5" />
              </svg>
            </span>
            {f.backToTop}
          </Link>
        </div>
      </div>
    </footer>
  );
}
