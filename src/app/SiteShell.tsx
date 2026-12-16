"use client";

import { usePathname, useRouter } from "next/navigation";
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
  // Поточна сторінка (адреса може мати слеш у кінці через trailingSlash): «About me» активний на
  // /about, кнопка «Get in touch» на /contact; «My work» веде до секції головної й не підсвічується.
  const path = usePathname().replace(/\/+$/, "") || "/";
  const activeHref =
    path === "/about" ? "/about" : path === "/work" || path.startsWith("/work/") ? "/work" : undefined;
  const contactActive = path === "/contact";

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
        // Шапка над вмістом сторінок (у них z-10 і z-20): інакше відкрите мобільне меню лежить під фото.
        className="z-30"
        name={name}
        role={t.role}
        logoHref="/#top"
        navigationLabel="Main"
        openLabel={t.menuOpen}
        closeLabel={t.menuClose}
        items={[
          { label: t.work, href: "/#work" },
          { label: t.workPage, href: "/work" },
          { label: t.about, href: "/about" },
        ]}
        activeHref={activeHref}
        actions={
          <>
            <LanguageSwitch value={language} onChange={setLanguage} label={t.langLabel} />
            <Button
              variant="secondary"
              onClick={goTo("#contacts")}
              aria-current={contactActive ? "page" : undefined}
              className={
                contactActive ? "underline decoration-accent decoration-1 underline-offset-4" : undefined
              }
            >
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
