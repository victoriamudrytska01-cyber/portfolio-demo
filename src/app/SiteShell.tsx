"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { Button } from "@/components/Button/Button";
import { Header } from "@/components/Header/Header";
import { LanguageSwitch } from "@/components/LanguageSwitch/LanguageSwitch";
import { Footer } from "@/components/sections/Footer";
import { home, name } from "@/content/home";
import { useLanguage } from "@/content/useLanguage";

/**
 * Спільна розкладка всіх сторінок: шапка (id `top`) зверху, вміст сторінки, футер (id `footer`)
 * знизу. Підключається в `layout.tsx`, сторінки шапку й футер не повторюють. Якорі ведуть на
 * `/#…`, тож працюють з будь-якої сторінки. Мову читає з того самого сховища, що й сторінки.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useLanguage();
  const t = home[language];
  const router = useRouter();

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
  }, [t.htmlLang]);

  const goTo = (hash: string) => () => {
    router.push(`/${hash}`);
  };

  return (
    <>
      <Header
        id="top"
        name={name}
        role={t.role}
        logoHref="/#top"
        navigationLabel="Main"
        openLabel={t.menuOpen}
        closeLabel={t.menuClose}
        items={[
          { label: t.work, href: "/#work" },
          { label: t.about, href: "/#about" },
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

      {children}

      <Footer t={t} />
    </>
  );
}
