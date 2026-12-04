"use client";

import { useEffect } from "react";
import { Button } from "@/components/Button/Button";
import { Header } from "@/components/Header/Header";
import { LanguageSwitch } from "@/components/LanguageSwitch/LanguageSwitch";
import { About } from "@/components/sections/About";
import { Contacts } from "@/components/sections/Contacts";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Skills } from "@/components/sections/Skills";
import { home, name } from "@/content/home";
import { useLanguage } from "@/content/useLanguage";

/**
 * Головна сторінка: шапка (id `top`), секції hero, about, skills, contacts і футер (id `footer`).
 * Меню працює на якорях; секції з роботами поки немає.
 */
export function HomeScreen() {
  const [language, setLanguage] = useLanguage();
  const t = home[language];

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
  }, [t.htmlLang]);

  const goTo = (hash: string) => () => {
    window.location.hash = hash;
  };

  return (
    <>
      <Header
        id="top"
        name={name}
        role={t.role}
        logoHref="#top"
        navigationLabel="Main"
        openLabel={t.menuOpen}
        closeLabel={t.menuClose}
        items={[
          { label: t.about, href: "#about" },
          { label: t.skills, href: "#skills" },
          { label: t.contacts, href: "#contacts" },
        ]}
        actions={
          <>
            <LanguageSwitch value={language} onChange={setLanguage} label={t.langLabel} />
            <Button variant="secondary" onClick={goTo("#contacts")}>
              {t.touch}
            </Button>
          </>
        }
      />

      <main>
        <Hero t={t} onCta={goTo("#contacts")} />
        <About />
        <Skills />
        <Contacts />
      </main>

      <Footer />
    </>
  );
}
