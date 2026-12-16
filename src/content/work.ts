// Тексти сторінки «Роботи» (/work), англійською (основна) і українською.
// Самі кейси (назва, роль, теги, опис) беруться з Keystatic (src/content/work/*/index.mdoc).
import type { Language } from "./home";

export const workPage = {
  EN: {
    title: "Selected work",
    caption: "UX/UI case studies",
    cta: "View case study",
    switcherLabel: "Choose a case study",
    empty: "New case studies are coming soon.",
  },
  UA: {
    title: "Вибрані роботи",
    caption: "UX/UI-кейси",
    cta: "Переглянути кейс",
    switcherLabel: "Оберіть кейс",
    empty: "Нові кейси зʼявляться незабаром.",
  },
} satisfies Record<Language, Record<string, string>>;

// Тексти сторінки окремого кейсу (/work/[slug]).
export const workCase = {
  EN: { back: "Back to work", tagsLabel: "Tags", otherWork: "Other work" },
  UA: { back: "Назад до робіт", tagsLabel: "Теги", otherWork: "Інші роботи" },
} satisfies Record<Language, Record<string, string>>;
