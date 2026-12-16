// Тексти сторінки «Роботи» (/work), англійською (основна) і українською.
// Самі кейси (назва, роль, теги, опис) беруться з Keystatic (src/content/work/*/index.mdoc).
import type { Language } from "./home";

export const workPage = {
  EN: {
    title: "Selected work",
    intro: "Case studies from research and user flows to the final interface.",
    viewCase: "View case study",
    indexLabel: "Case index",
    goToCase: "Go to case",
    empty: "New case studies are coming soon.",
  },
  UA: {
    title: "Вибрані роботи",
    intro: "Кейси від дослідження й сценаріїв користувача до готового інтерфейсу.",
    viewCase: "Переглянути кейс",
    indexLabel: "Покажчик кейсів",
    goToCase: "Перейти до кейсу",
    empty: "Нові кейси зʼявляться незабаром.",
  },
} satisfies Record<Language, Record<string, string>>;

// Тексти сторінки окремого кейсу (/work/[slug]).
export const workCase = {
  EN: { back: "Back to work", tagsLabel: "Tags", otherWork: "Other work" },
  UA: { back: "Назад до робіт", tagsLabel: "Теги", otherWork: "Інші роботи" },
} satisfies Record<Language, Record<string, string>>;
