"use client";

import { About } from "@/components/sections/About";
import { Contacts } from "@/components/sections/Contacts";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { home } from "@/content/home";
import { useLanguage } from "@/content/useLanguage";

/**
 * Головна сторінка: секції hero, about, work і contacts. Шапка (id `top`) і футер (id `footer`)
 * живуть у `layout.tsx` через `SiteShell`.
 */
export function HomeScreen() {
  const [language] = useLanguage();
  const t = home[language];

  const goTo = (hash: string) => () => {
    window.location.hash = hash;
  };

  return (
    <main>
      <Hero t={t} onCta={goTo("#contacts")} />
      <About t={t} />
      <Work t={t} />
      <Contacts t={t} language={language} />
    </main>
  );
}
