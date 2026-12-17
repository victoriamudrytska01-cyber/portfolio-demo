"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

/**
 * Єдина точка підключення GSAP. Плагіни реєструються один раз тут, а компоненти імпортують
 * `gsap`, `ScrollTrigger` і `useGSAP` звідси, а не напряму з пакетів.
 * Анімації запускаємо лише всередині `useGSAP` (тільки в браузері, з автоматичним прибиранням).
 */
gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };
