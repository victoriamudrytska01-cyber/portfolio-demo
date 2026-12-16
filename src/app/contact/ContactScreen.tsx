"use client";

import { useRef } from "react";
import { AboutCtaOrbits } from "@/components/sections/AboutCtaOrbits";
import { ContactForm } from "@/components/sections/ContactForm";
import { EmailBlock } from "@/components/sections/EmailBlock";
import { useReveal } from "@/components/sections/useReveal";
import { contact, linkedinUrl } from "@/content/contact";
import { home } from "@/content/home";
import { useLanguage } from "@/content/useLanguage";

/**
 * Сторінка «Контакти»: заголовок (єдиний h1) і рядок ліворуч, форма заявки праворуч (нижче lg під
 * текстом), пошта з кнопкою «Copy email» (`EmailBlock`): від lg під рядком у лівій колонці, нижче lg
 * під формою на всю ширину. Форма імпортується з
 * `ContactForm` (та сама, що в секції «Контакти» на головній, Server Action `sendContact`).
 * Позаду тихі орбітні дуги з крапкою `accent` у правому нижньому куті (від lg), як на `/about`.
 * Шапка й футер спільні (layout.tsx). Поява при прокрутці через `data-reveal`.
 */
export function ContactScreen() {
  const [language] = useLanguage();
  const ref = useRef<HTMLElement>(null);
  useReveal(ref, "ab--motion");

  const t = home[language];
  const c = contact[language];
  const email = t.contactSection.email;
  const linkedin = { href: linkedinUrl, label: c.linkedin, ariaLabel: c.linkedinLabel };

  return (
    <main ref={ref}>
      {/* ab-cta-sec: контейнер розмірів (cqw) для орбіт, як у секції about-cta. */}
      <section id="contact" className="ab-cta-sec relative scroll-mt-header overflow-hidden px-4 py-section md:px-gutter">
        <AboutCtaOrbits />
        <div className="relative z-10 grid grid-cols-1 gap-8 border-t border-line pt-8 md:pt-stack lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-5">
            <h1
              data-reveal
              className="ab-reveal ab-contact-title font-serif text-heading font-normal text-ink lg:text-display"
            >
              {c.title}
            </h1>
            <p
              data-reveal
              style={{ "--i": 1 } as React.CSSProperties}
              className="ab-reveal mt-8 max-w-lead font-sans text-body text-ink-muted md:text-lead lg:mt-stack"
            >
              {c.text}
            </p>
            <div
              data-reveal
              style={{ "--i": 2 } as React.CSSProperties}
              className="ab-reveal mt-stack hidden lg:block"
            >
              <EmailBlock
                email={email}
                label={c.emailLabel}
                copyLabel={c.copyEmail}
                copiedLabel={c.copiedEmail}
                linkedin={linkedin}
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ContactForm
              t={t}
              language={language}
              revealIndex={2}
              className="ab-reveal relative flex flex-col gap-6"
            />
            {/* Нижче lg пошта стоїть під формою на всю ширину; від lg вона в лівій колонці. */}
            <div
              data-reveal
              style={{ "--i": 3 } as React.CSSProperties}
              className="ab-reveal mt-8 border-t border-line pt-6 lg:hidden"
            >
              <EmailBlock
                email={email}
                label={c.emailLabel}
                copyLabel={c.copyEmail}
                copiedLabel={c.copiedEmail}
                linkedin={linkedin}
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
