// Тексти сторінки «Контакти» (/contact), англійською (основна) і українською. Тексти самої форми
// (поля, помилки, успіх, збій) лежать у home.ts, розділ contactSection.form, і тут не дублюються.
import type { Language } from "./home";

export const contact = {
  EN: {
    title: "Get in touch",
    text: "Write to me about a role, an internship or a project.",
  },
  UA: {
    title: "Зв'язатися",
    text: "Напишіть мені про позицію, стажування або проєкт.",
  },
} as const;

export type ContactContent = (typeof contact)[Language];
