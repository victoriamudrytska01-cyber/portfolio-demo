"use client";

import type { RefObject } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { token, tokenTimes } from "@/lib/tokens";

/** Тривалість однієї появи, секунди (500–800 мс). */
const DURATION = 0.75;
/** Момент появи: верх елемента досяг цієї частини висоти вікна. */
const START = "clamp(top 90%)";

/** Скільки максимум чекаємо завантаження картинки перед появою, мс (щоб поява не зависла). */
const IMAGE_WAIT = 1500;

/** Проміс: усі картинки всередині елемента завантажені (або помилка, або минув IMAGE_WAIT). */
const imagesReady = (root: HTMLElement) => {
  const pending = Array.from(root.querySelectorAll("img")).filter((img) => !img.complete);
  if (pending.length === 0) return Promise.resolve();
  return new Promise<void>((resolve) => {
    let left = pending.length;
    const done = () => {
      left -= 1;
      if (left <= 0) resolve();
    };
    pending.forEach((img) => {
      img.loading = "eager"; // відкладена картинка вантажиться одразу, а не чекає наближення до екрана
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", done, { once: true });
    });
    window.setTimeout(resolve, IMAGE_WAIT);
  });
};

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
 * Для `prefers-reduced-motion: reduce` лишається лише проявлення (`opacity`): без зсувів (також збоку), без
 * розкриття фото й руху за скролом, лінії не малюються, а видно одразу (або проявляються разом із блоком).
 *
 * Без блимання: до запуску CSS (`globals.css`, правила `[data-scroll-root]:not([data-scroll-ready])`)
 * ховає ці елементи, хук виставляє початковий стан і лише тоді додає `data-scroll-ready`. Запобіжник
 * там само показує їх через 1,5 с, якщо скрипт не запрацював. Анімуються `opacity`, `transform`,
 * `clip-path` і змінна лінії, тож розкладка не зсувається.
 */
export function useScrollReveal(root: RefObject<HTMLElement | null>, key?: string) {
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      // Одна гілка для обох налаштувань: проявлення (opacity) є завжди, а зсуви, розкриття фото, рух за
      // скролом і малювання ліній лише коли рух дозволений (prefers-reduced-motion: no-preference).
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", still: "(prefers-reduced-motion: reduce)" }, (context) => {
        const motion = Boolean(context.conditions?.motion);
        const pick = (selector: string) =>
          gsap.utils.toArray<HTMLElement>(selector, el).filter((n) => !n.closest("[data-intro]"));
        const wide = window.matchMedia("(min-width: 80rem)").matches;
        const rise = token("--spacing-8");
        const side = tokenTimes("--spacing-8", 3);

        // Блоки, рядки, картки: одна пачка, що потрапила у вікно, виходить по черзі.
        const items = pick("[data-reveal]");
        items.forEach((n) => {
          const kind = n.dataset.reveal;
          if (!motion || kind === "fade") gsap.set(n, { opacity: 0 });
          else if (wide && kind === "left") gsap.set(n, { opacity: 0, x: side === 0 ? 0 : `-${side}` });
          else if (wide && kind === "right") gsap.set(n, { opacity: 0, x: side });
          else gsap.set(n, { opacity: 0, y: rise });
        });
        // Розкриття фото, що лежать усередині блоків з data-reveal (картки кейсів): стартують разом зі
        // своєю карткою (а не від власного тригера, що спрацьовував пізніше за картку), коли картинка вже завантажена.
        // Без руху фото лише проявляється, без розкриття й без руху за скролом.
        const STAGGER = 0.12;
        const photoReveal = new Map<HTMLElement, gsap.core.Tween>();
        const drift = motion ? token("--spacing-6") : 0;
        const photos = pick('[data-scroll="photo"]');
        photos.forEach((f) => {
          const reveal = gsap.from(f, {
            opacity: 0,
            ...(motion ? { clipPath: "inset(0% 0% 100% 0%)" } : {}),
            duration: DURATION,
            ease: motion ? "power2.inOut" : "power1.out",
            clearProps: "opacity,clipPath",
            paused: true,
          });
          photoReveal.set(f, reveal);
          // Легкий рух за скролом (рухається вся рамка, картинка не обрізається).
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
          // Фото поза картками з data-reveal з'являється від власного тригера.
          if (!f.closest("[data-reveal]")) {
            ScrollTrigger.create({
              trigger: f,
              start: START,
              onEnter: () => imagesReady(f).then(() => reveal.play()),
            });
          }
        });

        if (items.length) {
          ScrollTrigger.batch(items, {
            start: START,
            interval: 0.1,
            onEnter: (batch) => {
              // Чекаємо картинки (до 1,5 с), щоб картка й фото з'являлись разом, а не фото з запізненням.
              Promise.all(batch.map((n) => imagesReady(n as HTMLElement))).then(() => {
                gsap.to(batch, {
                  opacity: 1,
                  x: 0,
                  y: 0,
                  duration: DURATION,
                  ease: "power3.out",
                  stagger: STAGGER,
                  clearProps: "opacity,transform",
                });
                batch.forEach((n, i) => {
                  n.querySelectorAll<HTMLElement>('[data-scroll="photo"]').forEach((f) => {
                    photoReveal.get(f)?.delay(i * STAGGER).play();
                  });
                });
              });
            },
          });
        }

        // Заголовки по словах (без руху: слова лише проявляються).
        pick('[data-scroll="words"]').forEach((h) => {
          const words = gsap.utils.toArray<HTMLElement>("[data-intro-word]", h);
          const targets = words.length > 0 ? words : [h];
          gsap.from(targets, {
            opacity: 0,
            ...(motion ? { yPercent: 40 } : {}),
            duration: DURATION,
            ease: "power3.out",
            stagger: { amount: Math.min(0.4, targets.length * 0.06) },
            clearProps: "opacity,transform",
            scrollTrigger: { trigger: h, start: START, toggleActions: "play none none none" },
          });
        });

        if (motion) {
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
          // Лінії переходять на малювання (псевдоелемент за змінною --p).
          el.setAttribute("data-scroll-motion", "");
        } else {
          // Без руху лінії не малюються: межа видна одразу (або проявляється разом із блоком).
          el.removeAttribute("data-scroll-motion");
        }

        // Початковий стан виставлено: знімаємо CSS-приховування.
        el.setAttribute("data-scroll-ready", "");

        // Шрифти й картинки зсувають розкладку: перераховуємо позиції.
        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });
    },
    // `key` змінився (інший набір блоків): попередні анімації скасовуються й налаштовуються заново.
    { scope: root, dependencies: [key], revertOnUpdate: true },
  );
}
