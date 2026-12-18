"use client";

import { useRef } from "react";
import { AboutApproach } from "@/components/sections/AboutApproach";
import { AboutCta } from "@/components/sections/AboutCta";
import { AboutFacts } from "@/components/sections/AboutFacts";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { AboutTools } from "@/components/sections/AboutTools";
import { AboutWork } from "@/components/sections/AboutWork";
import { useScrollReveal } from "@/lib/useScrollReveal";
import { about } from "@/content/about";
import { home } from "@/content/home";
import { useLanguage } from "@/content/useLanguage";
import { useIntro } from "@/lib/useIntro";

/**
 * Сторінка «Про мене»: п'ять секцій (about-intro, about-work «02», about-approach «03», about-facts,
 * about-cta). Шапка й футер спільні (layout.tsx), сторінка їх не повторює. Мова з того самого
 * сховища, що й на головній.
 */
export function AboutScreen() {
  const [language] = useLanguage();
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref);
  useIntro(ref);

  const t = about[language];

  return (
    <main ref={ref} data-intro-root data-scroll-root>
      <AboutIntro t={t} />
      <AboutWork t={t} />
      <AboutApproach t={t} />
      <AboutFacts t={t} />
      <AboutTools t={t} />
      <AboutCta t={t} label={home[language].touch} />
    </main>
  );
}
