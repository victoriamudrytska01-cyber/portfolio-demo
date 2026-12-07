# Сторінка «Про мене» (`/about`)

Остаточний опис сторінки. Одна сторінка, обидві мови (EN основна, UA) через `useLanguage`, тексти в `src/content/about.ts` (форма `{ EN: {...}, UA: {...} } as const`, `Language` і `name` беруться з `home.ts`). Шапка й футер спільні й описані в [layout.md](layout.md), сторінка їх не повторює: вона віддає лише `<main>`. Пункт «About me» у шапці й «About» у футері ведуть на `/about`. Підсвічування активного пункту за шляхом поки не робимо.

## Загальні правила

- Кольори, розміри тексту, радіуси й пропорції тільки з токенів `@theme`. Нових токенів, hex і значень у квадратних дужках немає.
- Бічне поле: `px-4` на вузькому екрані, `px-gutter` від `md`. Між секціями `py-section`, якорі `scroll-mt-header`. Брейкпоінти `md` (768 px) і `lg` (1024 px), перевіряємо 375, 768, 1024, 1440 px.
- Усі картинки через `next/image` з `alt`. Анімації (поява при прокрутці, рух орбіт, паралакс) вимикаються при `prefers-reduced-motion`.
- Поява блоків при прокрутці за тим самим патерном, що в About, Work і Footer (`data-reveal`, `is-visible`).
- Секції сторінки лежать у `src/components/sections/`, stories не потрібні.

## Типографіка (нові токени не додаємо)

| Елемент | Токен |
| --- | --- |
| Роль «UX/UI DESIGNER · JUNIOR» (UA «UX/UI-ДИЗАЙНЕРКА · JUNIOR») | `font-sans text-caption uppercase tracking-widest text-ink-muted` |
| Ім'я «Victoria Mudrytska» | `font-serif italic text-heading text-ink`, нижче `lg` зменшене до 2/3 токена, як h1 |
| h1 секції 1 | `font-serif text-heading text-ink`, нижче `lg` зменшений до 2/3 токена, як заголовки головної |
| Заголовки секцій 2–6 (h2) | `font-serif text-lead text-ink` |
| Назви проєктів у секції 3 | `font-serif text-lead text-ink` |
| Номери 01–04 у секції 5 | `font-serif italic text-lead text-ink-muted` (як номери в Work) |
| Основний текст | `font-sans text-body text-ink-muted`, від `md` `text-lead` |
| Вступний абзац секції 1 | `font-sans text-body text-ink`, від `md` `text-lead` |

## 1. about-intro

- **id:** `about-intro`.
- **Зміст** (`about.ts`, ключ `intro`):
  - EN: рядок «UX/UI DESIGNER · JUNIOR» (на самому верху), ім'я «Victoria Mudrytska», h1 «I design interfaces that make it easy to get from choice to result», абзац «I'm looking for my first position in a product team building mobile apps, web services or SaaS products.» Підпису «ABOUT ME» у секції немає.
  - UA: «UX/UI-ДИЗАЙНЕРКА · JUNIOR», «Victoria Mudrytska», h1 «Проєктую інтерфейси, у яких легко дійти від вибору до результату», абзац «Шукаю першу позицію в продуктовій команді, яка створює мобільні застосунки, веб-сервіси або SaaS-продукти.» Підпису «ПРО МЕНЕ» немає.
  - Слів «віддалена» і «стажування» тут немає (рішення за питанням 18).
- **Фото:** `src/assets/portrait.jpg` (1122×1402, 4:5, 166 КБ), `next/image`, `priority`, `sizes` за шириною колонки. Контейнер `aspect-portrait` з `object-cover object-top`, тому обличчя (верхня третина кадру) не обрізається на жодній ширині. Тонка рамка `border border-line`, без тіней. Alt: EN «Portrait of Victoria Mudrytska», UA «Портрет Victoria Mudrytska» (у `about.ts`). Заміна фото: той самий файл `src/assets/portrait.jpg`, код не чіпаємо.
- **Графіка** (лише та, що вже є на головній, нових форм немає): орбіти (колові дуги `border-line`, дві суцільні й дві пунктирні, одна крапка `accent`; світіння `glow` тут не використовуємо, бо секція різко обрізала б його внизу). Стрічки VM на цій сторінці немає. Орбіти лежать позаду фото, тож ніколи не накривають обличчя; лінії виходять із-за кутів рамки. Декор окремим компонентом секції (не FlowMap, бо в нього підписи проєктів, і не ContactOrbits, бо він прив'язаний до блока Contacts), `aria-hidden`.
  - **1440:** орбіти з центром у правому нижньому куті фото (так дуги не заходять на текст ліворуч), вони виходять із-за нижнього й лівого країв рамки й плавно згасають (маска). Крапка `accent` на дузі поза рамкою.
  - **1024:** те саме, менше.
  - **768:** одна колонка; орбіти обрізані по лінії нижнього краю фото, щоб не заходити під текст.
  - **375:** лишаються одна суцільна й одна пунктирна дуга, приглушені (`opacity`); текст не перекривається.
- **Поведінка:**
  - **1440 і 1024:** дві колонки (flex): текст ліворуч, фото з орбітами праворуч шириною 4/11 вмісту (на 1440 близько 478 px, на 1024 близько 340 px). Верх тексту вирівняний по верху фото (`items-start`): великі літери рядка ролі стоять на одному рівні з верхнім краєм фото (відступ -0,28 em). Лівий край ролі, імені, h1 і абзацу спільний: зазор гліфів курсивного «V» (-0,08 em), «I» в h1 (-0,02 em) і в абзаці (-0,06 em) прибраний від'ємним відступом. Вертикальні кроки: роль до імені 24 px, ім'я до h1 32 px, h1 до абзацу 48 px (з токенів відступів). h1 з `text-wrap: balance`; абзац шириною 24ch (близько 28–32 символи в рядку) з `text-wrap: pretty`. Проміжок між блоком тексту й фото дорівнює бічному полю `gutter` (`gap-x-gutter`); видимий проміжок до найдовшого рядка залежить від переносу слів і трохи більший. Порядок тексту зверху вниз: роль, ім'я, h1, абзац (абзац обмежений `max-w-lead`).
  - **768:** одна колонка, фото над текстом, ширина `w-ribbon`.
  - **375:** одна колонка, фото над текстом на всю ширину вмісту.

## 2. about-drive

- **id:** `about-drive`.
- **Зміст** (`drive`): заголовок EN «What drives me», UA «Що мене рухає». Текст EN: «I'm interested in where product logic meets strong visual presentation. I like it when a user moves easily from choice to result and immediately finds the function they need. I want to influence the product as a whole: the link between idea, logic, visual character and implementation.» UA: «Мене цікавить поєднання логіки продукту й сильної візуальної подачі. Мені подобається, коли користувач легко проходить шлях від вибору до результату й одразу знаходить потрібну функцію. Хочу впливати на продукт у цілому: на зв'язок між ідеєю, логікою, візуальним характером і реалізацією.»
- **Поведінка:** від `lg` сітка 12 колонок: заголовок у лівій колонці (1–7), текст у колонках 8–12, тих самих, де опис у рядках Work. Нижче `lg` одна колонка на всю ширину з полями (`px-4` / `md:px-gutter`). Окремого токена ширини тексту немає.

## 3. about-work

- **id:** `about-work`.
- **Зміст** (`work`): заголовок EN «What I've worked on», UA «З чим я працювала». Три проєкти, кожен: назва окремо й опис окремо, без посилань.

| Назва (EN / UA) | Опис EN | Опис UA |
| --- | --- | --- |
| NORDA | A mobile app for planning trips around your own budget, interests and preferred pace, with personalised recommendations. I researched competitors, built a persona and journey map, and designed the screens. | Мобільний застосунок для планування подорожей під власний бюджет, інтереси й бажаний темп, з персоналізованими рекомендаціями. Провела дослідження конкурентів, зібрала персону та journey map, спроєктувала екрани. |
| RentFlow | A learning project: B2B SaaS for managing rentals. I worked through the property manager persona and created the screens for their work. | Навчальний проєкт: B2B SaaS для керування орендою. Пропрацювала персону менеджера й створила екрани для його роботи. |
| Redesign of an Italian premium real estate website / Редизайн італійського сайту преміальної нерухомості | I redesigned the catalogue, filters and the property page. | Перепроєктувала каталог, фільтри й сторінку об'єкта. |

- **Стиль:** стиль рядків Work (на головній блока кейсів немає, лише рядки Work): тонка лінія `border-line` над кожним рядком, поява при прокрутці, hover лише на пристроях із наведенням (лінія яскравішає). Номерів і підписів немає. Рядки однакової висоти.
- **Поведінка:** від `lg` subgrid 12 колонок: назва в колонках 1–7, опис у колонках 8–12. На 768 і 375 одна колонка: назва, під нею опис.

## 4. about-can

- **id:** `about-can`.
- **Зміст** (`can`): заголовок EN «What I can do», UA «Що можу робити». Текст EN: «I design interfaces in Figma: from information structure and navigation to finished screens and their responsive versions. I'm drawn to tasks where a complex process has to be made clear, like trip planning or rental management.» UA: «Проєктую інтерфейси у Figma: від структури інформації та навігації до готових екранів і їхніх адаптивних версій. Мене тягне до задач, де складний процес треба зробити зрозумілим, як планування подорожі чи керування орендою.»
- **Поведінка:** як секція 2.

## 5. about-facts

- **id:** `about-facts`.
- **Зміст** (`facts`): заголовок EN «A few facts about me», UA «Кілька фактів про мене». Чотири факти з номерами 01–04.

| № | EN | UA |
| --- | --- | --- |
| 01 | Demanding of my work: I notice weak spots and improve them through iterations. | Вимоглива до своєї роботи: помічаю слабкі місця й покращую їх ітераціями. |
| 02 | I'm drawn to an expressive, restrained aesthetic: typography, proportions, space. | Мені близька виразна, стримана естетика: типографіка, пропорції, простір. |
| 03 | I work with AI agents: I involve them in visual materials and code. I built the portfolio site from design system to finished page, working with them. | Працюю з AI-агентами: залучаю їх до візуальних матеріалів і коду. Сайт-портфоліо зібрала від дизайн-системи до готової сторінки, працюючи з ними. |
| 04 | I'm learning English and French to broaden my professional options. | Вивчаю англійську та французьку, щоб розширити професійні можливості. |

- **Поведінка:** 768, 1024 і 1440 px: сітка 2×2. 375 px: одна колонка. Номери 01–04 як дрібна типографічна деталь (курсив із засічками, `ink-muted`) над текстом факту.

## 6. about-cta

- **id:** `about-cta`.
- **Зміст** (`cta`): EN «If your team is looking for a junior designer, get in touch.», UA «Якщо у вашій команді шукають junior-дизайнера, напишіть мені.» Кнопка `Button` (`primary`, `lg`, `withArrow`) з `href="/contact"`: напис як на головній, EN «Get in touch», UA «Зв'язатися» (`home.ts`, `touch`).
- **Поведінка:** текст і кнопка в колонці, кнопка за змістом; від `lg` у сітці так само, як секції 2 і 4.
- **Залежність:** сторінка `/contact` робиться одразу після `/about`. Нічого не пушимо, поки `/contact` не існує.

## Метадані сторінки

`export const metadata` у `src/app/about/page.tsx` за зразком головної (статичні, англійською): title «Victoria Mudrytska — About me», description «I design interfaces that make it easy to get from choice to result.» Мови `<html lang>` виставляє `SiteShell`.

## Готові підготовчі кроки

- `Button` має атрибут `href` (рендериться як `next/link`, без `<a>` усередині `<button>`), історія `AsLink` і оновлена документація в Storybook.
- Фото стиснуте до `src/assets/portrait.jpg` (1122×1402, JPEG 85%, 166 КБ).
- «About» у шапці й футері веде на `/about` (`SiteShell.tsx`, `home.ts`, [layout.md](layout.md)).

## Відкриті питання

- Секція About на головній поки лишається як є (її скоротимо пізніше до короткого заклику з посиланням на `/about`).
- Підсвічування активного пункту навігації за шляхом: окремий крок.
