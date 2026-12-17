// Тексти головного екрана зі старого сайту (portfolio/src/Home.tsx), англійською (основна) і українською.
export type Language = "EN" | "UA";

export const name = "Victoria Mudrytska";

/** Тексти картки в блоці Work на головній: підпис, назва, опис і рядок з роллю та роком. */
export type WorkCardText = { label: string; title: string; description: string; meta: string };

export const home = {
  EN: {
    htmlLang: "en",
    role: "UX/UI Designer",
    work: "Work",
    contacts: "Contacts",
    about: "About me",
    touch: "Get in touch",
    title: "I design",
    italic: ["mobile apps and", "websites where the path", "is easy to follow"],
    lead: "For companies whose users go from choice to result without extra steps.",
    status: "Looking for a junior position or internship.",
    art: "Paper ribbon shaped like the letters VM",
    aboutSection: {
      number: "02",
      // Посилання під фактами на сторінку /about.
      moreLink: "More about me",
      title: "Clarity in mind.",
      italic: "Character in detail.",
      intro:
        "I'm Victoria, a junior UX/UI designer focused on clear structure and thoughtful visual design.",
      projects:
        "My projects span travel planning, property management and real estate. I focus on organising complex information and making the next step clear.",
      path:
        "I create user flows, wireframes and responsive interfaces in Figma. I'm looking for my first remote role or internship.",
      facts: [
        { label: "Focus", value: "Mobile and web" },
        { label: "Tool", value: "Figma" },
        { label: "Next", value: "Junior role or internship" },
      ],
    },
    // Блок «Work» під першим екраном: підпис, посилання на кейс і кнопка на /work (самі кейси з Keystatic).
    selectedWork: {
      number: "01",
      label: "Work",
      openCase: "Open case",
      allWork: "All work",
      // Тексти карток за slug кейсу (англійською). Для кейсу, якого тут немає, картка бере дані з Keystatic.
      cards: {
        norda: {
          label: "MOBILE APP",
          title: "NORDA",
          description:
            "I designed a travel app that helps travellers choose places within their budget and build a day-by-day itinerary.",
          meta: "UX Research · UI Design · 2026",
        },
        "romolini-redesign": {
          label: "WEBSITE REDESIGN",
          title: "Romolini Immobiliare",
          description:
            "I redesigned the catalogue, filters and property pages so buyers can explore Italian villas, compare their layouts and request a private viewing.",
          meta: "UX/UI Design · 2026",
        },
        rentflow: {
          label: "B2B SAAS",
          title: "RentFlow",
          description:
            "I designed a workspace for property managers to spot overdue rent, review payment history and follow up with tenants.",
          meta: "UX Research · UX/UI Design · 2026",
        },
      } as Record<string, WorkCardText>,
    },
    workSection: {
      number: "03",
      label: "Expertise",
      title: "Thoughtful flows.",
      italic: "Distinctive interfaces.",
      rows: [
        {
          number: "01",
          title: "Mobile experiences",
          italic: "",
          tags: "User flows / Wireframes / Screens",
          text: "Clear journeys. Purposeful screens.",
        },
        {
          number: "02",
          title: "Web ",
          italic: "interfaces",
          tags: "Information structure / UI / Responsive",
          text: "Responsive layouts that bring order to complex information.",
        },
      ],
      footer: "Designed in Figma. Considered at every scale.",
    },
    contactSection: {
      number: "04",
      label: "Contact",
      title: "The next",
      italic: "chapter.",
      text: "Have a junior role or internship in mind? Let's start a conversation.",
      // Посилання під формою на сторінку /contact.
      allLink: "All ways to get in touch",
      email: "victoriamudrytska01@gmail.com",
      form: {
        name: { label: "Name", placeholder: "Your name" },
        email: { label: "Email", placeholder: "name@example.com" },
        message: {
          label: "Message",
          placeholder: "Tell me about the role or project",
          hint: "Up to 1000 characters",
        },
        send: "Send",
        reply: "I usually reply within two working days.",
        errors: {
          name: "Enter your name",
          email: "Enter a valid email",
          message: "Write a message",
          tooLong: "The message is too long: up to 1000 characters.",
        },
        success: "Thank you, I will reply soon.",
        // Запасні тексти (у розділі 5 docs їх немає).
        summary: "Please check the fields below:",
        sending: "Sending…",
        failed: "Couldn't send. Please write to me directly at {email}.",
      },
    },
    footerSection: {
      backToTop: "Back to top",
      copyright: "© 2026 Victoria Mudrytska",
      navLabel: "Footer",
      links: [
        { label: "About", href: "/about/" },
        { label: "Work", href: "/work/" },
        { label: "Contact", href: "/#contacts" },
      ],
    },
    langLabel: "Language",
    menuOpen: "Open menu",
    menuClose: "Close menu",
  },
  UA: {
    htmlLang: "uk",
    role: "UX/UI дизайнерка",
    work: "Роботи",
    contacts: "Контакти",
    about: "Про мене",
    touch: "Зв'язатися",
    title: "Створюю",
    italic: ["мобільні застосунки", "й сайти, де шлях", "легко пройти"],
    lead: "Для компаній, чиї користувачі йдуть від вибору до результату без зайвих кроків.",
    status: "Шукаю junior-позицію або стажування.",
    art: "Паперова стрічка у формі літер VM",
    aboutSection: {
      number: "02",
      moreLink: "Більше про мене",
      title: "Ясність у думках.",
      italic: "Характер у деталях.",
      intro:
        "Я Вікторія, junior UX/UI дизайнерка. Зосереджуюсь на ясній структурі й продуманому візуальному дизайні.",
      projects:
        "Мої проєкти охоплюють планування подорожей, управління нерухомістю й продаж нерухомості. Я зосереджуюсь на тому, щоб упорядковувати складну інформацію й робити наступний крок зрозумілим.",
      path:
        "Створюю користувацькі флоу, вайрфрейми й адаптивні інтерфейси у Figma. Шукаю першу віддалену роботу або стажування.",
      facts: [
        { label: "Фокус", value: "Мобільні й веб" },
        { label: "Інструмент", value: "Figma" },
        { label: "Далі", value: "junior-позиція або стажування" },
      ],
    },
    // Тексти карток українською поки не задані: картки беруть дані з Keystatic.
    selectedWork: {
      number: "01",
      label: "Роботи",
      openCase: "Відкрити кейс",
      allWork: "Усі роботи",
      cards: {} as Record<string, WorkCardText>,
    },
    workSection: {
      number: "03",
      label: "Спеціалізація",
      title: "Продумані флоу.",
      italic: "Виразні інтерфейси.",
      rows: [
        {
          number: "01",
          title: "Мобільний досвід",
          italic: "",
          tags: "Користувацькі флоу / Вайрфрейми / Екрани",
          text: "Зрозумілі шляхи. Доцільні екрани.",
        },
        {
          number: "02",
          title: "Веб-",
          italic: "інтерфейси",
          tags: "Структура інформації / UI / Адаптивність",
          text: "Адаптивні макети, що впорядковують складну інформацію.",
        },
      ],
      footer: "Створено у Figma. Продумано на кожному розмірі.",
    },
    contactSection: {
      number: "04",
      label: "Контакти",
      title: "Наступна",
      italic: "глава.",
      text: "Є junior-роль або стажування? Давайте поговоримо.",
      allLink: "Усі способи звʼязку",
      email: "victoriamudrytska01@gmail.com",
      form: {
        name: { label: "Ім'я", placeholder: "Ваше ім'я" },
        email: { label: "Пошта", placeholder: "name@example.com" },
        message: {
          label: "Повідомлення",
          placeholder: "Розкажіть про роль або проєкт",
          hint: "до 1000 символів",
        },
        send: "Надіслати",
        reply: "Зазвичай відповідаю протягом двох робочих днів.",
        // UA-тексти помилок полів підтверджені власницею сайту.
        errors: {
          name: "Введіть ім'я",
          email: "Введіть коректну пошту",
          message: "Напишіть повідомлення",
          tooLong: "Повідомлення задовге: до 1000 символів.",
        },
        success: "Дякую, відповім найближчим часом.",
        // Запасні тексти (у розділі 5 docs їх немає).
        summary: "Перевірте, будь ласка, поля нижче:",
        sending: "Надсилаю…",
        failed: "Не вдалося надіслати. Напишіть мені напряму на {email}.",
      },
    },
    footerSection: {
      backToTop: "Нагору",
      copyright: "© 2026 Victoria Mudrytska",
      navLabel: "Підвал сайту",
      links: [
        { label: "Про мене", href: "/about/" },
        { label: "Роботи", href: "/work/" },
        { label: "Контакти", href: "/#contacts" },
      ],
    },
    langLabel: "Мова",
    menuOpen: "Відкрити меню",
    menuClose: "Закрити меню",
  },
} as const;
