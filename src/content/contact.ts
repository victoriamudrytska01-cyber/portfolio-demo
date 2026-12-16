// Тексти сторінки «Контакти» (/contact), англійською (основна) і українською. Тексти самої форми
// (поля, помилки, успіх, збій) лежать у home.ts, розділ contactSection.form, і тут не дублюються.
import type { Language } from "./home";

// Профіль LinkedIn (другий канал зв'язку): адреса однакова для обох мов.
export const linkedinUrl = "https://www.linkedin.com/in/victoria-mudrytska-6b78a3421/";

export const contact = {
  EN: {
    linkedin: "LinkedIn",
    linkedinLabel: "LinkedIn profile",
    title: "Get in touch",
    text: "Write to me about a role, an internship or a project.",
    emailLabel: "Or by email",
    copyEmail: "Copy email",
    copiedEmail: "Copied",
  },
  UA: {
    linkedin: "LinkedIn",
    linkedinLabel: "Профіль LinkedIn",
    title: "Звʼязатися",
    text: "Напишіть мені про позицію, стажування або проєкт.",
    emailLabel: "Або на пошту",
    copyEmail: "Скопіювати пошту",
    copiedEmail: "Скопійовано",
  },
} as const;

export type ContactContent = (typeof contact)[Language];
