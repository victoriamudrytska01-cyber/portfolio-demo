// Тексти головного екрана зі старого сайту (portfolio/src/Home.tsx), англійською (основна) і українською.
export type Language = "EN" | "UA";

export const name = "Victoria Mudrytska";

export const home = {
  EN: {
    htmlLang: "en",
    role: "UX/UI Designer",
    work: "My work",
    contacts: "Contacts",
    about: "About me",
    touch: "Get in touch",
    title: "I design",
    italic: ["mobile apps and", "websites where the path", "is easy to follow"],
    lead: "For companies whose users go from choice to result without extra steps.",
    status: "Looking for a junior position or internship.",
    art: "Paper ribbon shaped like the letters VM",
    aboutSection: {
      number: "01",
      title: "Clarity in mind.",
      italic: "Character in detail.",
      intro:
        "I'm Victoria, a junior UX/UI designer. I bring structure, clarity and a considered visual language to digital interfaces.",
      projects:
        "My three projects show how I think. NORDA guides a traveller from choosing a destination to a plan for every day. RentFlow puts a property manager's objects, payments and overdue rents on one screen. My real estate redesign turns a hard-to-search catalogue into one you can filter and browse with ease.",
      path: "I design flows, wireframes and screens in Figma. I've completed a UX/UI course, and I'm looking for my first junior position or internship, remotely, in a team where I can grow.",
      facts: [
        { label: "Focus", value: "Mobile & web" },
        { label: "Tool", value: "Figma" },
        { label: "Next", value: "Junior role or internship" },
      ],
    },
    langLabel: "Language",
    menuOpen: "Open menu",
    menuClose: "Close menu",
  },
  UA: {
    htmlLang: "uk",
    role: "UX/UI дизайнерка",
    work: "Мої роботи",
    contacts: "Контакти",
    about: "Про мене",
    touch: "Зв'язатися",
    title: "Створюю",
    italic: ["мобільні застосунки", "й сайти, де шлях", "легко пройти"],
    lead: "Для компаній, чиї користувачі йдуть від вибору до результату без зайвих кроків.",
    status: "Шукаю junior-позицію або стажування.",
    art: "Паперова стрічка у формі літер VM",
    aboutSection: {
      number: "01",
      title: "Ясність у думках.",
      italic: "Характер у деталях.",
      intro:
        "Я Вікторія, junior UX/UI дизайнерка. Приношу структуру, ясність і продуману візуальну мову в цифрові інтерфейси.",
      projects:
        "Мої три проєкти показують, як я мислю. NORDA веде мандрівника від вибору напрямку до плану на кожен день. RentFlow збирає об'єкти, оплати й прострочення менеджера на одному екрані. У моєму редизайні сайту нерухомості каталог, у якому важко щось знайти, стає таким, який легко фільтрувати й переглядати.",
      path: "Проєктую флоу, вайрфрейми й екрани у Figma. Закінчила курс UX/UI і шукаю першу junior-позицію або стажування, віддалено, у команді, де зможу рости.",
      facts: [
        { label: "Фокус", value: "Мобільні й веб" },
        { label: "Інструмент", value: "Figma" },
        { label: "Далі", value: "junior-позиція або стажування" },
      ],
    },
    langLabel: "Мова",
    menuOpen: "Відкрити меню",
    menuClose: "Закрити меню",
  },
} as const;
