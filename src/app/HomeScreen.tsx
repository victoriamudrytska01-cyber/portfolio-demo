"use client";

import { useRef } from "react";
import { About } from "@/components/sections/About";
import { Contacts } from "@/components/sections/Contacts";
import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Work } from "@/components/sections/Work";
import { localize } from "@/app/(site)/work/localize";
import type { WorkCase } from "@/app/(site)/work/WorkScreen";
import { home } from "@/content/home";
import { useLanguage } from "@/content/useLanguage";
import { useIntro } from "@/lib/useIntro";
import { useScrollReveal } from "@/lib/useScrollReveal";

/**
 * Головна сторінка: секції hero, about, work і contacts. Шапка (id `top`) і футер (id `footer`)
 * живуть у `layout.tsx` через `SiteShell`.
 */
export function HomeScreen({ cases }: { cases: WorkCase[] }) {
  const [language] = useLanguage();
  const t = home[language];
  const ref = useRef<HTMLElement>(null);
  useIntro(ref);
  useScrollReveal(ref);

  const goTo = (hash: string) => () => {
    window.location.hash = hash;
  };

  return (
    <main ref={ref} data-intro-root data-scroll-root>
      <Hero t={t} onCta={goTo("#contacts")} />
      <SelectedWork t={t} cases={cases.map((c) => localize(c, language))} />
      <About t={t} />
      <Work t={t} />
      <Contacts t={t} language={language} />
    </main>
  );
}
