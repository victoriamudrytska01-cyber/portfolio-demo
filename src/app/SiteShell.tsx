"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { Button } from "@/components/Button/Button";
import { Header } from "@/components/Header/Header";
import { LanguageSwitch } from "@/components/LanguageSwitch/LanguageSwitch";
import { Footer } from "@/components/sections/Footer";
import { home, name } from "@/content/home";
import { useLanguage } from "@/content/useLanguage";

/** Адреса без слеша в кінці: щоб `/about` і `/about/` вважались однією сторінкою. */
const trimSlash = (p: string) => p.replace(/\/+$/, "") || "/";

/** Розділи, які не є сторінками сайту: перехід на них іде звичайним шляхом, без плавного переходу. */
const outsideSite = ["/keystatic", "/api", "/storybook"];

/**
 * Спільна розкладка всіх сторінок: шапка (id `top`) зверху, вміст сторінки, футер (id `footer`)
 * знизу. Підключається в `layout.tsx`, сторінки шапку й футер не повторюють. Якорі ведуть на
 * `/#…`, тож працюють з будь-якої сторінки. Мову читає з того самого сховища, що й сторінки.
 *
 * Плавний перехід між сторінками (crossfade): клік по внутрішньому посиланню перехоплюється, а
 * навігація запускається всередині `document.startViewTransition`; перехід завершується, коли
 * адреса змінилась і нова сторінка вже в DOM. Шапка й футер мають власні імена переходу
 * (`globals.css`) і не анімуються, тож не блимають. Crossfade лишається й для `prefers-reduced-motion` (це лише проявлення, без руху). Це працює для будь-яких посилань сайту (також
 * без обгорток у кожній сторінці), не змінює `next.config`, а адмінку `/keystatic` не чіпає.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useLanguage();
  const t = home[language];
  const router = useRouter();
  const pathname = usePathname();
  // Поточна сторінка (адреса може мати слеш у кінці через trailingSlash): «About me» активний на
  // /about, кнопка «Get in touch» на /contact.
  const path = trimSlash(pathname);
  const activeHref =
    path === "/about" ? "/about/" : path === "/work" || path.startsWith("/work/") ? "/work/" : undefined;
  const contactActive = path === "/contact";

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
  }, [t.htmlLang]);

  // Завершення переходу: адреса змінилась, нова сторінка вже в DOM.
  const finish = useRef<(() => void) | null>(null);
  useEffect(() => {
    finish.current?.();
    finish.current = null;
  }, [pathname]);

  const navigate = useCallback(
    (href: string) => {
      const target = new URL(href, window.location.href);
      const samePage = trimSlash(target.pathname) === trimSlash(window.location.pathname);
      if (samePage || !document.startViewTransition) {
        router.push(href);
        return;
      }
      document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            finish.current = resolve;
            router.push(href);
            // Запобіжник: якщо адреса чомусь не змінилась, перехід не висить.
            window.setTimeout(resolve, 1500);
          }),
      );
    },
    [router],
  );

  // Усі внутрішні посилання (Link у шапці, футері, секціях) ідуть через navigate.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a");
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (outsideSite.some((p) => url.pathname === p || url.pathname.startsWith(`${p}/`))) return;
      if (trimSlash(url.pathname) === trimSlash(window.location.pathname)) return;
      event.preventDefault();
      navigate(url.pathname + url.search + url.hash);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [navigate]);

  const goTo = (hash: string) => () => {
    navigate(`/${hash}`);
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
          { label: t.work, href: "/work/" },
          { label: t.about, href: "/about/" },
        ]}
        activeHref={activeHref}
        actions={
          <>
            <LanguageSwitch value={language} onChange={setLanguage} label={t.langLabel} />
            <Button
              variant="secondary"
              onClick={goTo("#contacts")}
              data-menu-close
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
