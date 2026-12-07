import { useEffect, type RefObject } from "react";

/**
 * Плавна поява блоків при прокрутці: елемент з `data-reveal` отримує `is-visible`, коли потрапляє
 * у вікно. Контейнер отримує клас `motionClass`, за яким CSS ховає блоки до появи. При
 * prefers-reduced-motion нічого не ховається.
 */
export function useReveal(ref: RefObject<HTMLElement | null>, motionClass: string) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    root.classList.add(motionClass);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 },
    );
    root.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));

    return () => {
      root.classList.remove(motionClass);
      observer.disconnect();
    };
  }, [ref, motionClass]);
}
