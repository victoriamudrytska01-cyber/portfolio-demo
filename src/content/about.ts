// Тексти сторінки «Про мене» (/about), англійською (основна) і українською. Опис: docs/about.md.
// Ім'я й тип мови беруться з home.ts.
import type { Language } from "./home";

export const about = {
  EN: {
    intro: {
      eyebrow: "About me",
      role: "UX/UI Designer · Junior",
      title: "I design interfaces that make it easy to get from choice to result",
      text: "I'm looking for my first position in a product team building mobile apps, web services or SaaS products.",
      photoAlt: "Portrait of Victoria Mudrytska",
    },
    drive: {
      title: "What drives me",
      text: "I'm interested in where product logic meets strong visual presentation. I like it when a user moves easily from choice to result and immediately finds the function they need. I want to influence the product as a whole: the link between idea, logic, visual character and implementation.",
    },
    work: {
      title: "What I've worked on",
      projects: [
        {
          name: "NORDA",
          text: "A mobile app for planning trips around your own budget, interests and preferred pace, with personalised recommendations. I researched competitors, built a persona and journey map, and designed the screens.",
        },
        {
          name: "RentFlow",
          text: "A learning project: B2B SaaS for managing rentals. I worked through the property manager persona and created the screens for their work.",
        },
        {
          name: "Redesign of an Italian premium real estate website",
          text: "I redesigned the catalogue, filters and the property page.",
        },
      ],
    },
    can: {
      title: "What I can do",
      text: "I design interfaces in Figma: from information structure and navigation to finished screens and their responsive versions. I'm drawn to tasks where a complex process has to be made clear, like trip planning or rental management.",
    },
    facts: {
      title: "A few facts about me",
      items: [
        { number: "01", text: "Demanding of my work: I notice weak spots and improve them through iterations." },
        { number: "02", text: "I'm drawn to an expressive, restrained aesthetic: typography, proportions, space." },
        {
          number: "03",
          text: "I work with AI agents: I involve them in visual materials and code. I built the portfolio site from design system to finished page, working with them.",
        },
        { number: "04", text: "I'm learning English and French to broaden my professional options." },
      ],
    },
    cta: {
      text: "If your team is looking for a junior designer, get in touch.",
    },
  },
  UA: {
    intro: {
      eyebrow: "Про мене",
      role: "UX/UI-дизайнерка · Junior",
      title: "Проєктую інтерфейси, у яких легко дійти від вибору до результату",
      text: "Шукаю першу позицію в продуктовій команді, яка створює мобільні застосунки, веб-сервіси або SaaS-продукти.",
      photoAlt: "Портрет Victoria Mudrytska",
    },
    drive: {
      title: "Що мене рухає",
      text: "Мене цікавить поєднання логіки продукту й сильної візуальної подачі. Мені подобається, коли користувач легко проходить шлях від вибору до результату й одразу знаходить потрібну функцію. Хочу впливати на продукт у цілому: на зв'язок між ідеєю, логікою, візуальним характером і реалізацією.",
    },
    work: {
      title: "З чим я працювала",
      projects: [
        {
          name: "NORDA",
          text: "Мобільний застосунок для планування подорожей під власний бюджет, інтереси й бажаний темп, з персоналізованими рекомендаціями. Провела дослідження конкурентів, зібрала персону та journey map, спроєктувала екрани.",
        },
        {
          name: "RentFlow",
          text: "Навчальний проєкт: B2B SaaS для керування орендою. Пропрацювала персону менеджера й створила екрани для його роботи.",
        },
        {
          name: "Редизайн італійського сайту преміальної нерухомості",
          text: "Перепроєктувала каталог, фільтри й сторінку об'єкта.",
        },
      ],
    },
    can: {
      title: "Що можу робити",
      text: "Проєктую інтерфейси у Figma: від структури інформації та навігації до готових екранів і їхніх адаптивних версій. Мене тягне до задач, де складний процес треба зробити зрозумілим, як планування подорожі чи керування орендою.",
    },
    facts: {
      title: "Кілька фактів про мене",
      items: [
        { number: "01", text: "Вимоглива до своєї роботи: помічаю слабкі місця й покращую їх ітераціями." },
        { number: "02", text: "Мені близька виразна, стримана естетика: типографіка, пропорції, простір." },
        {
          number: "03",
          text: "Працюю з AI-агентами: залучаю їх до візуальних матеріалів і коду. Сайт-портфоліо зібрала від дизайн-системи до готової сторінки, працюючи з ними.",
        },
        { number: "04", text: "Вивчаю англійську та французьку, щоб розширити професійні можливості." },
      ],
    },
    cta: {
      text: "Якщо у вашій команді шукають junior-дизайнера, напишіть мені.",
    },
  },
} as const;

export type AboutContent = (typeof about)[Language];
