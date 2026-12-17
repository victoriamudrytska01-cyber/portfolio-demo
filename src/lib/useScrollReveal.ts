"use client";

import type { RefObject } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { token, tokenTimes } from "@/lib/tokens";

/** Тривалість однієї появи, секунди (500–800 мс). */
const DURATION = 0.75;
/** Момент появи: верх елемента досяг цієї частини висоти вікна. */
const START = "clamp(top 90%)";

/**
 * Поява елементів при прокрутці (GSAP ScrollTrigger). Кожен елемент з'являється один раз.
 * Корінь (`main` сторінки або `footer`) має `data-scroll-root` і ref, що передається сюди.
 * Розмітка (усе, що всередині `data-intro` першого екрана, пропускається):
 * - `data-reveal`: блок, абзац, рядок списку чи картка, виїжджає знизу з проявленням; кілька, що
 *   потрапили у вікно разом, виходять по черзі. `data-reveal="fade"`: лише проявлення (без зсуву),
 *   `"left"` / `"right"`: від xl виїжджає збоку;
 * - `data-scroll="words"`: заголовок з `SplitWords`, з'являється по словах;
 * - `data-scroll="photo"`: рамка фото розкривається згори вниз і трохи рухається за скролом;
 * - `data-line`: лінія (верхня межа `border-t`) малюється зліва направо.
 * Для `prefers-reduced-motion` нічого не рухається, усе видно одразу.
 *
 * Без блимання: до запуску CSS (`globals.css`, правила `[data-scroll-root]:not([data-scroll-ready])`)
 * ховає ці елементи, хук виставляє початковий стан і лише тоді додає `data-scroll-ready`. Запобіжник
 * там само показує їх через 1,5 с, якщо скрипт не запрацював. Анімуються `opacity`, `transform`,
 * `clip-path` і змінна лінії, тож розкладка не зсувається.
 */
export function useScrollReveal(root: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const pick = (selector: string) =>
          gsap.utils.toArray<HTMLElement>(selector, el).filter((n) => !n.closest("[data-intro]"));
        const wide = window.matchMedia("(min-width: 80rem)").matches;
        const rise = token("--spacing-8");
        const side = tokenTimes("--spacing-8", 3);

        // Блоки, рядки, картки: одна пачка, що потрапила у вікно, виходить по черзі.
        const items = pick("[data-reveal]");
        items.forEach((n) => {
          const kind = n.dataset.reveal;
          if (kind === "fade") gsap.set(n, { opacity: 0 });
          else if (wide && kind === "left") gsap.set(n, { opacity: 0, x: side === 0 ? 0 : `-${side}` });
          else if (wide && kind === "right") gsap.set(n, { opacity: 0, x: side });
          else gsap.set(n, { opacity: 0, y: rise });
        });
        if (items.length) {
          ScrollTrigger.batch(items, {
            start: START,
            interval: 0.1,
            onEnter: (batch) =>
              gsap.to(batch, {
                opacity: 1,
                x: 0,
                y: 0,
                duration: DURATION,
                ease: "power3.out",
                stagger: 0.12,
                clearProps: "opacity,transform",
              }),
          });
        }

        // Заголовки по словах.
        pick('[data-scroll="words"]').forEach((h) => {
          const words = gsap.utils.toArray<HTMLElement>("[data-intro-word]", h);
          const targets = words.length > 0 ? words : [h];
          gsap.from(targets, {
            opacity: 0,
            yPercent: 40,
            duration: DURATION,
            ease: "power3.out",
            stagger: { amount: Math.min(0.4, targets.length * 0.06) },
            clearProps: "opacity,transform",
            scrollTrigger: { trigger: h, start: START, toggleActions: "play none none none" },
          });
        });

        // Фото: розкриття згори вниз і легкий рух за скролом (рухається вся рамка, картинка не обрізається).
        const drift = token("--spacing-6");
        pick('[data-scroll="photo"]').forEach((f) => {
          gsap.from(f, {
            opacity: 0,
            clipPath: "inset(0% 0% 100% 0%)",
            duration: DURATION,
            ease: "power2.inOut",
            clearProps: "opacity,clipPath",
            scrollTrigger: { trigger: f, start: START, toggleActions: "play none none none" },
          });
          if (drift !== 0) {
            gsap.fromTo(
              f,
              { y: drift },
              {
                y: `-${drift}`,
                ease: "none",
                scrollTrigger: { trigger: f, start: "top bottom", end: "bottom top", scrub: true },
              },
            );
          }
        });

        // Лінії малюються зліва направо (CSS читає змінну --p).
        pick("[data-line]").forEach((l) => {
          gsap.fromTo(
            l,
            { "--p": 0 },
            {
              "--p": 1,
              duration: DURATION,
              ease: "power2.out",
              scrollTrigger: { trigger: l, start: START, toggleActions: "play none none none" },
            },
          );
        });

        // Початковий стан виставлено: знімаємо CSS-приховування, лінії переходять на малювання.
        el.setAttribute("data-scroll-motion", "");
        el.setAttribute("data-scroll-ready", "");

        // Шрифти й картинки зсувають розкладку: перераховуємо позиції.
        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        el.removeAttribute("data-scroll-motion");
        el.setAttribute("data-scroll-ready", "");
      });
    },
    { scope: root },
  );
}
