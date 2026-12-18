// Тексти сторінки «Про мене» (/about), англійською (основна) і українською. Опис: docs/about.md.
// Імʼя й тип мови беруться з home.ts.
import type { Language } from "./home";

export const about = {
  EN: {
    intro: {
      role: "UX/UI Designer · Junior",
      title: "I design interfaces that make it easy to get from choice to result",
      text: "I completed a UX/UI course at GoIT and work in Figma. I'm looking for my first position in a product team that builds mobile apps, web services or SaaS products.",
      photoAlt: "Portrait of Victoria Mudrytska",
    },
    work: {
      number: "02",
      title: "What I've worked on",
      projects: [
        {
          name: "NORDA",
          kind: "Mobile app",
          tags: ["Competitor research", "Persona", "Journey map", "Screens"],
          text: "A mobile app for planning trips around your own budget, interests and preferred pace, with personalised recommendations. I researched competitors, built a persona and journey map, and designed the screens.",
        },
        {
          name: "RentFlow",
          kind: "B2B SaaS · Learning project",
          tags: ["Persona", "Screens"],
          text: "A learning project: B2B SaaS for managing rentals. I worked through the property manager persona and created the screens for their work.",
        },
        {
          name: "Redesign",
          kind: "Italian premium real estate website",
          tags: ["Catalogue", "Filters", "Property page"],
          text: "I redesigned the catalogue, filters and the property page.",
        },
      ],
    },
    approach: {
      number: "03",
      title: "My approach",
      heading: { before: "Where logic meets ", accent: "visual character", after: "." },
      driveLabel: "What drives me",
      driveText:
        "I like it when a user moves easily from choice to result and immediately finds the function they need. I want to influence the product as a whole: the link between idea, logic, visual character and implementation.",
      driveNote:
        "I'm drawn to tasks where a complex process has to be made clear, like trip planning or rental management.",
      canLabel: "What I can do",
      items: [
        { number: "01", title: "Structure", text: "Information structure and navigation." },
        { number: "02", title: "Interface", text: "Finished screens in Figma." },
        { number: "03", title: "Adaptation", text: "Responsive layouts for desktop, tablet and mobile." },
      ],
    },
    facts: {
      number: "04",
      title: "A few facts about me",
      items: [
        {
          number: "01",
          word: "Refinement",
          text: "Demanding of my work: I notice weak spots and improve them through iterations.",
        },
        {
          number: "02",
          word: "Restraint",
          text: "I'm drawn to an expressive, restrained aesthetic: typography, proportions, space.",
        },
        {
          number: "03",
          word: "AI workflow",
          text: "I work with AI agents on visuals and code. I put this portfolio together, from design system to finished page, working with them.",
        },
        {
          number: "04",
          word: "Languages",
          text: "I'm learning English and French to broaden my professional options.",
        },
      ],
    },
    tools: {
      number: "05",
      title: "Tools",
      items: [
        { number: "01", name: "Figma", text: "Interface design, prototypes and the design system." },
        { number: "02", name: "Claude", text: "An AI agent for code, copy and design-system checks." },
        { number: "03", name: "Keystatic", text: "A CMS for the case studies in this portfolio." },
        { number: "04", name: "Next.js", text: "The framework this portfolio site is built on." },
        { number: "05", name: "Tailwind", text: "Styling driven by the design tokens." },
      ],
    },
    // Заклик: текст цілий, фраза в кінці виділяється курсивом кольору accent.
    cta: {
      before: "If your team is looking for a junior designer, ",
      accent: "get in touch",
      after: ".",
    },
  },
  UA: {
    intro: {
      role: "UX/UI-дизайнерка · Junior",
      title: "Проєктую інтерфейси, у яких легко дійти від вибору до результату",
      text: "Закінчила курс UX/UI у GoIT, працюю у Figma. Шукаю першу позицію в продуктовій команді, яка створює мобільні застосунки, веб-сервіси або SaaS-продукти.",
      photoAlt: "Портрет Victoria Mudrytska",
    },
    work: {
      number: "02",
      title: "З чим я працювала",
      projects: [
        {
          name: "NORDA",
          kind: "Мобільний застосунок",
          tags: ["Дослідження конкурентів", "Персона", "Journey map", "Екрани"],
          text: "Мобільний застосунок для планування подорожей під власний бюджет, інтереси й бажаний темп, з персоналізованими рекомендаціями. Провела дослідження конкурентів, зібрала персону та journey map, спроєктувала екрани.",
        },
        {
          name: "RentFlow",
          kind: "B2B SaaS · Навчальний проєкт",
          tags: ["Персона", "Екрани"],
          text: "Навчальний проєкт: B2B SaaS для керування орендою. Пропрацювала персону менеджера й створила екрани для його роботи.",
        },
        {
          name: "Редизайн",
          kind: "Італійський сайт преміальної нерухомості",
          tags: ["Каталог", "Фільтри", "Сторінка обʼєкта"],
          text: "Перепроєктувала каталог, фільтри й сторінку обʼєкта.",
        },
      ],
    },
    approach: {
      number: "03",
      title: "Мій підхід",
      heading: { before: "Де логіка зустрічається з ", accent: "візуальним характером", after: "." },
      driveLabel: "Що мене рухає",
      driveText:
        "Мені подобається, коли користувач легко проходить шлях від вибору до результату й одразу знаходить потрібну функцію. Хочу впливати на продукт у цілому: на звʼязок між ідеєю, логікою, візуальним характером і реалізацією.",
      driveNote:
        "Мене приваблюють завдання, де складний процес треба зробити зрозумілим, як планування подорожі чи керування орендою.",
      canLabel: "Що можу робити",
      items: [
        { number: "01", title: "Структура", text: "Інформаційна архітектура та навігація." },
        { number: "02", title: "Інтерфейс", text: "Готові екрани у Figma." },
        { number: "03", title: "Адаптація", text: "Адаптивні макети для десктопу, планшета й мобільного." },
      ],
    },
    facts: {
      number: "04",
      title: "Кілька фактів про мене",
      items: [
        {
          number: "01",
          word: "Вимогливість",
          text: "Вимоглива до своєї роботи: помічаю слабкі місця й покращую їх ітераціями.",
        },
        {
          number: "02",
          word: "Стриманість",
          text: "Мені близька виразна, стримана естетика: типографіка, пропорції, простір.",
        },
        {
          number: "03",
          word: "Робота з AI",
          text: "Працюю з AI-агентами: залучаю їх до візуальних матеріалів і коду. Сайт-портфоліо створила, працюючи з ними: від дизайн-системи до готової сторінки.",
        },
        {
          number: "04",
          word: "Мови",
          text: "Вивчаю англійську та французьку, щоб розширити професійні можливості.",
        },
      ],
    },
    tools: {
      number: "05",
      title: "Інструменти",
      items: [
        { number: "01", name: "Figma", text: "Дизайн інтерфейсів, прототипи й дизайн-система." },
        { number: "02", name: "Claude", text: "AI-агент для коду, текстів і перевірки дизайн-системи." },
        { number: "03", name: "Keystatic", text: "CMS для кейсів у цьому портфоліо." },
        { number: "04", name: "Next.js", text: "Фреймворк, на якому зроблено сайт-портфоліо." },
        { number: "05", name: "Tailwind", text: "Стилі на основі токенів дизайн-системи." },
      ],
    },
    cta: {
      before: "Якщо у вашій команді шукають junior-дизайнера, ",
      accent: "напишіть мені",
      after: ".",
    },
  },
} as const;

export type AboutContent = (typeof about)[Language];
