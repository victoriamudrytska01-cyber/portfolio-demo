"use client";

import { useRef } from "react";
import { AboutCan } from "@/components/sections/AboutCan";
import { AboutCta } from "@/components/sections/AboutCta";
import { AboutDrive } from "@/components/sections/AboutDrive";
import { AboutFacts } from "@/components/sections/AboutFacts";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { AboutWork } from "@/components/sections/AboutWork";
import { useReveal } from "@/components/sections/useReveal";
import { about } from "@/content/about";
import { home } from "@/content/home";
import { useLanguage } from "@/content/useLanguage";

/**
 * Сторінка «Про мене»: шість секцій. Шапка й футер спільні (layout.tsx), сторінка їх не повторює.
 * Мова з того самого сховища, що й на головній.
 */
export function AboutScreen() {
  const [language] = useLanguage();
  const ref = useRef<HTMLElement>(null);
  useReveal(ref, "ab--motion");

  const t = about[language];

  return (
    <main ref={ref}>
      <AboutIntro t={t} />
      <AboutDrive t={t} />
      <AboutWork t={t} />
      <AboutCan t={t} />
      <AboutFacts t={t} />
      <AboutCta t={t} label={home[language].touch} />
    </main>
  );
}
