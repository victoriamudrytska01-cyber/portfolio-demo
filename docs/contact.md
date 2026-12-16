# Сторінка «Контакти» (`/contact`)

Остаточний опис сторінки. Одна сторінка, обидві мови (EN основна, UA) через `useLanguage`. Тексти сторінки в `src/content/contact.ts` (форма `{ EN: {...}, UA: {...} } as const`), тексти форми, помилок і пошта в `src/content/home.ts` (розділ `contactSection`). Шапка й футер спільні й описані в [layout.md](layout.md), сторінка їх не повторює: вона віддає лише `<main>`. На `/contact` у шапці підсвічена кнопка «Get in touch» (`aria-current="page"`, підкреслення `accent`). Сама `page.tsx` серверна (метадані), уся розкладка в клієнтському `ContactScreen`.

## Загальні правила

- Кольори, розміри тексту, радіуси й пропорції тільки з токенів `@theme`. Нових токенів, hex і значень у квадратних дужках немає.
- Бічне поле: `px-4` на вузькому екрані, `px-gutter` від `md`. Вертикальний відступ секції `py-section`, якір `scroll-mt-header`. Брейкпоінти `md` (768 px) і `lg` (1024 px), перевіряємо 375, 768, 1024, 1440 px.
- Поява блоків при прокрутці (`data-reveal`, `is-visible`, хук `useReveal`), вимикається при `prefers-reduced-motion`.
- Нових компонентів дизайн-системи немає: Button, FormField. Секційні компоненти лежать у `src/components/sections/`, stories не потрібні.

## 1. Форма зв'язку (єдина секція сторінки)

- **id:** `contact` (на `<section>`, єдиній секції сторінки: заголовок, форма й блок пошти; у сам компонент `ContactForm` `id` не додаємо). Секція має `scroll-mt-header`.
- **Заголовок** (`contact.ts`, ключ `title`): єдиний `h1` сторінки, `font-serif text-heading font-normal text-ink`: EN «Get in touch», UA «Звʼязатися». Нижче `md` зменшений до 2/3 токена, від `lg` `text-display` (вага 400), міжряддя як у `text-lead`.
- **Рядок** під заголовком (ключ `text`): EN «Write to me about a role, an internship or a project.», UA «Напишіть мені про позицію, стажування або проєкт.» `font-sans text-body text-ink-muted`, від `md` `text-lead`, шириною `max-w-lead`.
- **Форма:** компонент `ContactForm` (`src/components/sections/ContactForm.tsx`), той самий, що в секції «Контакти» на головній. Поля, правила перевірки, помилки, пастка `website`, захист від подвійного сабміту, успіх і збій описані в [homepage.md](homepage.md), розділ 5, і в CLAUDE.md, розділ «Форма заявки»; тут не дублюються. Відправка: Server Action `sendContact`. Під кнопкою рядок про час відповіді «I usually reply within two working days.» (UA: «Зазвичай відповідаю протягом двох робочих днів.»), `text-caption text-ink-muted`; він частина форми, тут не змінюється.
- **Пошта:** блок `EmailBlock` (`src/components/sections/EmailBlock.tsx`, клієнтський):
  - Підпис над поштою (ключ `emailLabel`): EN «OR BY EMAIL», UA «АБО НА ПОШТУ» (`font-sans text-caption uppercase tracking-widest text-ink-muted`).
  - Посилання `mailto:` на адресу з `home.ts` (`contactSection.email`), `font-sans text-body text-ink`, підкреслення `line`, при наведенні `accent`, видимий контур фокусу `accent`. Відступ від підпису `mt-3`.
  - Кнопка (відступ зверху `mt-4`): `Button` `secondary`, `md`. Напис EN «Copy email» / UA «Скопіювати пошту» (ключ `copyEmail`). Клік копіює адресу через `navigator.clipboard.writeText` і на 2 секунди міняє напис на EN «Copied» / UA «Скопійовано» (ключ `copiedEmail`), потім повертає. `aria-live="polite"`. Якщо копіювання недоступне або відхилене, напис не міняється і нічого не ламається.
  - Під кнопкою (`mt-6`) посилання «LinkedIn» (`contact.ts`: `linkedin`, `linkedinLabel`, адреса `linkedinUrl`): `target="_blank"` з `rel="noopener noreferrer"`, `aria-label` EN «LinkedIn profile», UA «Профіль LinkedIn», стиль як у посилання пошти.
  - Окремої пошти під формою на десктопі немає: адреса показана один раз (у DOM два екземпляри блока, один завжди прихований через `hidden` / `lg:hidden`).
- **Графіка:** позаду тихі орбітні дуги `AboutCtaOrbits` (`border-line`, дві суцільні й дві пунктирні, одна крапка `accent`), `aria-hidden`, від `lg`, у правому нижньому куті секції; нижче `lg` приховані.
- **Поведінка:**
  - **375 px:** один стовпець: `h1`, рядок, форма на всю ширину, кнопка «Send» на всю ширину, під формою (над тонкою лінією `border-line`, `mt-8 pt-6`) блок пошти на всю ширину: підпис, посилання, під ним кнопка «Copy email». Горизонтальної прокрутки немає.
  - **768 px:** так само один стовпець, `h1` на повному токені `text-heading`, блок пошти під формою.
  - **1024 px:** 12-колонкова сітка (`gap-x-8`): ліворуч (колонки 1–5) `h1`, рядок і під ним блок пошти (відступ `mt-stack`, без лінії), праворуч (колонки 7–12) форма. Блок пошти під формою прихований. Орбіти з'являються.
  - **1440 px:** те саме, відступи й текст ростуть плавно від ширини вікна, ліва межа збігається з шапкою (`px-gutter`).
