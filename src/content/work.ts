// Тексти сторінки «Роботи» (/work), англійською (основна) і українською.
// Самі кейси (назва, роль, рік, теги, опис, обкладинка) беруться з Keystatic (src/content/work/*/index.mdoc).
import type { Language } from "./home";

export const workPage = {
  EN: {
    title: "Three projects.",
    italic: "One clear approach.",
    lead: "Travel planning, property management and real estate.",
    text: "Each case starts with a real problem and ends with a clear interface: research, user flows, wireframes and final screens.",
    casesLabel: "Cases",
    focusLabel: "Focus",
    focusValue: "Mobile and web",
    toolLabel: "Tool",
    toolValue: "Figma",
    orbitLabel: "Projects",
    openCase: "Open case",
    clickHint: "Click a project",
    roleLabel: "Role",
    yearLabel: "Year",
    viewCase: "View case study",
    empty: "New case studies are coming soon.",
  },
  UA: {
    title: "Три проєкти.",
    italic: "Один чіткий підхід.",
    lead: "Планування подорожей, керування нерухомістю та real estate.",
    text: "Кожен кейс починається з реальної проблеми й закінчується зрозумілим інтерфейсом: дослідження, user flows, wireframes і фінальні екрани.",
    casesLabel: "Кейси",
    focusLabel: "Фокус",
    focusValue: "Мобільні та веб",
    toolLabel: "Інструмент",
    toolValue: "Figma",
    orbitLabel: "Проєкти",
    openCase: "Відкрити кейс",
    clickHint: "Натисни на проєкт",
    roleLabel: "Роль",
    yearLabel: "Рік",
    viewCase: "Дивитись кейс",
    empty: "Нові кейси зʼявляться незабаром.",
  },
} satisfies Record<Language, Record<string, string>>;

// Короткі підписи точок на орбіті: slug кейсу → підпис. Для кейсів, яких тут немає, підпис це їхня назва.
export const orbitShortNames: Record<string, Record<Language, string>> = {
  "romolini-redesign": { EN: "Romolini", UA: "Romolini" },
};

// Тексти сторінки окремого кейсу (/work/[slug]).
export const workCase = {
  EN: {
    caseStudy: "Case study",
    allWork: "All work",
    roleLabel: "Role",
    yearLabel: "Year",
    topicsLabel: "Topics",
    otherWork: "Other work",
    userFlow: "User flow",
    wireframes: "Wireframes",
  },
  UA: {
    caseStudy: "Кейс",
    allWork: "Усі роботи",
    roleLabel: "Роль",
    yearLabel: "Рік",
    topicsLabel: "Теми",
    otherWork: "Інші роботи",
    userFlow: "Користувацький шлях",
    wireframes: "Вайфрейми",
  },
} satisfies Record<Language, Record<string, string>>;
