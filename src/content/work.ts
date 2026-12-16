// Тексти сторінки «Роботи» (/work), англійською (основна) і українською.
// Самі кейси (назва, роль, теги, опис) беруться з Keystatic (src/content/work/*/index.mdoc).
import type { Language } from "./home";

export const workPage = {
  EN: {
    title: "Work",
    intro:
      "Selected case studies: from research and user flows to the final interface. Open a case to see the process and the result.",
    listLabel: "Case studies",
    empty: "New case studies are coming soon.",
  },
  UA: {
    title: "Роботи",
    intro:
      "Добірка кейсів: від дослідження й сценаріїв до готового інтерфейсу. Відкрийте кейс, щоб побачити процес і результат.",
    listLabel: "Кейси",
    empty: "Нові кейси зʼявляться незабаром.",
  },
} satisfies Record<Language, Record<string, string>>;

// Тексти сторінки окремого кейсу (/work/[slug]).
export const workCase = {
  EN: { back: "Back to work", tagsLabel: "Tags", otherWork: "Other work" },
  UA: { back: "Назад до робіт", tagsLabel: "Теги", otherWork: "Інші роботи" },
} satisfies Record<Language, Record<string, string>>;
