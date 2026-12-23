"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { token } from "@/lib/tokens";

/** Найдовша дозволена поява першого екрана, секунди. */
const MAX_DURATION = 1.5;


/**
 * Поява першого екрана при відкритті сторінки (GSAP, один таймлайн до 1,5 с).
 *
 * Розмітка: корінь сторінки (`main`) має `data-intro-root` і ref, що передається сюди; елементи, які
 * з'являються, мають `data-intro` зі значенням:
 * - `label`: мітка (з'являється першою);
 * - `title`: заголовок; якщо всередині `SplitWords`, з'являється по словах;
 * - `text`: абзаци й показники;
 * - `action`: кнопки, посилання, форма;
 * - `media`: фото, розкривається згори вниз;
 * - `visual`: велика графіка (орбіта), плавно проявляється без обрізки.
 * Порядок і час задано нижче. Якогось елемента на сторінці немає: його крок просто пропускається.
 *
 * Без блимання: до запуску CSS (`globals.css`, правило `[data-intro-root]:not([data-intro-ready])`)
 * ховає ці елементи; хук виставляє початковий стан GSAP і тільки потім знімає приховування
 * (`data-intro-ready`). Анімуються лише `opacity`, `transform` і `clip-path`, тож розкладка не
 * зсувається (CLS 0). Якщо користувач просить менше руху (`prefers-reduced-motion: reduce`), лишається лише проявлення (`opacity`): без зсувів, масштабу й розкриття.
 */
export function useIntro(root: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      // Обидві гілки показують однакове проявлення; зсуви, масштаб і розкриття (clip-path) є лише коли рух дозволений.
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", still: "(prefers-reduced-motion: reduce)" }, (context) => {
        const motion = Boolean(context.conditions?.motion);
        // Нижче md текст у блоці `data-intro-quick` (перший екран кейсу) проявляє лише CSS (`globals.css`),
        // щоб він не чекав на скрипт: тут його пропускаємо. Картинки (`media`) лишаються в таймлайні.
        // Українською текст чекає на скрипт, як на ширших екранах: інакше було б видно англійський.
        const quick = !window.matchMedia("(min-width: 48rem)").matches && document.documentElement.dataset.lang !== "UA";
        const all = (kind: string) =>
          gsap.utils
            .toArray<HTMLElement>(`[data-intro="${kind}"]`, el)
            .filter((n) => kind === "media" || !(quick && n.closest("[data-intro-quick]")));
        const labels = all("label");
        const titles = all("title");
        const texts = all("text");
        const actions = all("action");
        const medias = all("media");
        const visuals = all("visual");

        // Заголовок по словах; якщо слів немає (простий текст), з'являється сам заголовок.
        const words = titles.flatMap((t) => {
          const parts = gsap.utils.toArray<HTMLElement>("[data-intro-word]", t);
          return parts.length > 0 ? parts : [t];
        });

        const shift = motion ? token("--spacing-6") : 0;
        const rise = motion ? { y: shift } : {};
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          onComplete: () => {
            // Прибираємо вбудовані стилі, щоб після появи елементи були як у вихідній розмітці.
            gsap.set([...labels, ...words, ...texts, ...actions, ...medias, ...visuals], {
              clearProps: "opacity,transform,clipPath,willChange",
            });
          },
        });

        const spread = (count: number, each: number, max: number) => ({
          amount: Math.min(max, Math.max(0, count - 1) * each),
        });

        if (labels.length) {
          tl.from(labels, { opacity: 0, ...rise, duration: 0.5, stagger: spread(labels.length, 0.1, 0.2) }, 0);
        }
        if (words.length) {
          tl.from(
            words,
            { opacity: 0, ...(motion ? { yPercent: 40 } : {}), duration: 0.7, stagger: spread(words.length, 0.06, 0.4) },
            0.1,
          );
        }
        if (texts.length) {
          tl.from(texts, { opacity: 0, ...rise, duration: 0.6, stagger: spread(texts.length, 0.1, 0.2) }, 0.45);
        }
        if (actions.length) {
          tl.from(actions, { opacity: 0, ...rise, duration: 0.6, stagger: spread(actions.length, 0.1, 0.2) }, 0.65);
        }
        if (medias.length) {
          if (motion) {
            tl.from(medias, { opacity: 0, duration: 0.3, ease: "none" }, 0.15);
            tl.from(medias, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.1, ease: "power2.inOut" }, 0.15);
          } else {
            tl.from(medias, { opacity: 0, duration: 0.6, ease: "power1.out" }, 0.15);
          }
        }
        if (visuals.length) {
          tl.from(visuals, { opacity: 0, ...(motion ? { scale: 0.96 } : {}), duration: 1, ease: "power2.out" }, 0.2);
        }

        // Запобіжник: увесь вихід не довший за MAX_DURATION.
        if (tl.duration() > MAX_DURATION) tl.timeScale(tl.duration() / MAX_DURATION);

        // Початковий стан уже виставлений (from-твіни малюються одразу), тепер можна зняти CSS-приховування.
        el.setAttribute("data-intro-ready", "");
      });
    },
    { scope: root },
  );
}
