"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import dot from "@/assets/status-dot.svg";
import ribbon from "@/assets/ribbon-vm.png";
import { Button } from "@/components/Button/Button";
import type { home, Language } from "@/content/home";
import { SplitWords } from "@/lib/SplitWords";
import "./Hero.css";

type HeroProps = {
  /** Тексти поточної мови. */
  t: (typeof home)[Language];
  /** Дія кнопки першого екрана: перехід до контактів. */
  onCta: () => void;
};

/**
 * Перший екран (id `hero`): заголовок, підзаголовок, кнопка, статус і стрічка VM.
 * Стрічка прив'язана до текстового блоку: на вузькому екрані над ним, від lg праворуч від нього.
 */
export function Hero({ t, onCta }: HeroProps) {
  return (
    <section
      id="hero"
      className="hero scroll-mt-header flex flex-col items-stretch justify-center gap-8 px-4 pb-8 lg:flex-row lg:items-center lg:justify-between lg:px-gutter"
    >
      <div className="hero__art order-first lg:order-last lg:w-ribbon lg:flex-none">
        <div data-intro="media" className="hero__art-crop relative aspect-ribbon overflow-hidden">
          <Image src={ribbon} alt={t.art} priority sizes="100vw" className="hero__art-img" />
        </div>
      </div>

      <div className="hero__copy flex flex-col items-start lg:shrink-0">
        <h1 data-intro="title" className="flex flex-col font-normal">
          <span className="hero__strong font-display text-display text-ink">
            <SplitWords text={t.title} />
          </span>
          <span className="hero__italic font-serif text-heading italic text-ink">
            {t.italic.map((line) => (
              <span key={line}>
                <SplitWords text={line} />
              </span>
            ))}
          </span>
        </h1>
        <p data-intro="text" className="hero__lead mt-6 font-sans text-body text-ink-muted md:text-lead">{t.lead}</p>
        <div data-intro="action" className="hero__cta mt-8 md:mt-stack">
          <Button variant="primary" size="lg" withArrow onClick={onCta}>
            {t.touch}
          </Button>
        </div>
        <p data-intro="action" className="mt-8 flex items-center gap-3 font-sans text-caption text-ink-muted md:mt-stack md:text-small">
          {/* Крапка з assets як маска: колір дає токен accent, а не файл SVG. */}
          <span
            aria-hidden="true"
            className="hero__dot size-3 bg-accent"
            style={{ "--dot-url": `url(${dot.src})` } as CSSProperties}
          />
          {t.status}
        </p>
      </div>
    </section>
  );
}
