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
| Вступний абзац секції 1 | `font-sans text-ink`, розмір `text-lead` × 1,2 (на 1440 близько 20 px; токена між `text-lead` і `text-heading` немає), міжряддя 1,7, 3–4 рядки |

## 1. about-intro

- **id:** `about-intro`.
- **Зміст** (`about.ts`, ключ `intro`):
  - EN: рядок «UX/UI DESIGNER · JUNIOR» (на самому верху), ім'я «Victoria Mudrytska», h1 «I design interfaces that make it easy to get from choice to result», абзац «I completed a UX/UI course at GoIT and work in Figma. I'm looking for my first position in a product team that builds mobile apps, web services or SaaS products.» Підпису «ABOUT ME» у секції немає.
  - UA: «UX/UI-ДИЗАЙНЕРКА · JUNIOR», «Victoria Mudrytska», h1 «Проєктую інтерфейси, у яких легко дійти від вибору до результату», абзац «Закінчила курс UX/UI у GoIT, працюю у Figma. Шукаю першу позицію в продуктовій команді, яка створює мобільні застосунки, веб-сервіси або SaaS-продукти.» Підпису «ПРО МЕНЕ» немає.
  - Слів «віддалена» і «стажування» тут немає (рішення за питанням 18).
- **Фото:** `src/assets/portrait.jpg` (1122×1402, 4:5, 166 КБ), `next/image`, `priority`, `sizes` за шириною колонки. Контейнер `aspect-portrait` з `object-cover object-top`, тому обличчя (верхня третина кадру) не обрізається на жодній ширині. Тонка рамка `border border-line`, без тіней. Alt: EN «Portrait of Victoria Mudrytska», UA «Портрет Victoria Mudrytska» (у `about.ts`). Заміна фото: той самий файл `src/assets/portrait.jpg`, код не чіпаємо.
- **Графіка** (лише та, що вже є на головній, нових форм немає): орбіти (колові дуги `border-line`, дві суцільні й дві пунктирні, одна крапка `accent`; світіння `glow` тут не використовуємо, бо секція різко обрізала б його внизу). Стрічки VM на цій сторінці немає. Орбіти лежать позаду фото, тож ніколи не накривають обличчя; лінії виходять із-за кутів рамки. Декор окремим компонентом секції (не FlowMap, бо в нього підписи проєктів, і не ContactOrbits, бо він прив'язаний до блока Contacts), `aria-hidden`.
  - **1440:** орбіти з центром у правому нижньому куті фото (так дуги не заходять на текст ліворуч), вони виходять із-за нижнього й лівого країв рамки й плавно згасають (маска). Крапка `accent` на дузі поза рамкою.
  - **1024:** те саме, менше.
  - **768:** одна колонка; орбіти обрізані по лінії нижнього краю фото, щоб не заходити під текст.
  - **375:** лишаються одна суцільна й одна пунктирна дуга, приглушені (`opacity`); текст не перекривається.
- **Поведінка:**
  - **1440 і 1024:** дві колонки (flex): текст ліворуч, фото з орбітами праворуч шириною 4/11 вмісту (на 1440 близько 478 px, на 1024 близько 340 px). Верх тексту вирівняний по верху фото (`items-start`): великі літери рядка ролі стоять на одному рівні з верхнім краєм фото (відступ -0,28 em). Лівий край ролі, імені, h1 і абзацу спільний: зазор гліфів курсивного «V» (-0,08 em), «I» в h1 (-0,02 em) і в абзаці (-0,06 em) прибраний від'ємним відступом. Вертикальні кроки: роль до імені 32 px, ім'я до h1 32 px, h1 до абзацу 64 px (з токенів відступів). h1 з `text-wrap: balance`; абзац шириною 24ch (близько 28–32 символи в рядку) з `text-wrap: pretty`. Проміжок між блоком тексту й фото дорівнює бічному полю `gutter` (`gap-x-gutter`); видимий проміжок до найдовшого рядка залежить від переносу слів і трохи більший. Порядок тексту зверху вниз: роль, ім'я, h1, абзац (абзац обмежений `max-w-lead`).
  - **768:** одна колонка, фото над текстом, ширина `w-ribbon`.
  - **375:** одна колонка, фото над текстом на всю ширину вмісту.

## 3. about-work

Секція стоїть на сторінці одразу після about-intro (друга).

- **id:** `about-work`.
- **Підпис розділу:** «02» (курсив із засічками, колір `accent`), заголовок EN «What I've worked on» / UA «З чим я працювала» (`font-serif text-lead`), далі тонка лінія `border-line` на всю решту ширини.
- **Картки:** три картки проєктів у ряд, без посилань і без кліку. Від lg три рівні колонки з відступом `gutter`, на 768 дві колонки (третя картка на всю ширину внизу), на 375 одна колонка.
- **Вигляд картки:** рамка `border-line`, без тіней, фон `surface`, однакова висота (мін. висота від lg 460 px, від md 448 px), flex-колонка. Зверху вниз: великий номер 01/02/03 (`text-display`, курсив із засічками, колір `line`, вага 400), назва проєкту (`font-serif text-heading`, колір `ink`, однаковий розмір у всіх трьох картках), тип (`text-caption`, великі літери, `ink-muted`), опис (`text-body`, від md `text-lead`, `ink-muted`), унизу тонка лінія й теги (`text-caption`, великі літери, `ink-muted`, розділені «·»).
- **Графіка позаду тексту** (aria-hidden, `overflow: hidden` на картці): одне велике коло (`border-line`), одне пунктирне, одна крапка `accent` із м'яким світінням `glow`. Положення: NORDA праворуч зверху, RentFlow ліворуч зверху (коло) і праворуч знизу (пунктирне), третя праворуч посередині. На 375 радіуси менші (0,7).
- **Наведення й фокус:** плавне збільшення до `scale(1.02)` за 0,25 с (ease-out), рамка світлішає до `ink-muted`, без тіней, сусіди не зсуваються. При `prefers-reduced-motion` масштаб не анімується, лишається зміна рамки.
- **Поява:** `data-reveal` на кожному елементі `li`.
- **Тексти** (`about.ts`, `work.projects`: `name`, `kind`, `tags`, `text`):

| Назва | Тип EN / UA | Теги EN / UA |
| --- | --- | --- |
| NORDA | Mobile app / Мобільний застосунок | Competitor research · Persona · Journey map · Screens / Дослідження конкурентів · Персона · Journey map · Екрани |
| RentFlow | B2B SaaS · Learning project / B2B SaaS · Навчальний проєкт | Persona · Screens / Персона · Екрани |
| Redesign / Редизайн | Italian premium real estate website / Італійський сайт преміальної нерухомості | Catalogue · Filters · Property page / Каталог · Фільтри · Сторінка об'єкта |

Описи проєктів ті самі, що були (NORDA: «A mobile app for planning trips around your own budget, interests and preferred pace, with personalised recommendations. I researched competitors, built a persona and journey map, and designed the screens.» / UA «Мобільний застосунок для планування подорожей під власний бюджет, інтереси й бажаний темп, з персоналізованими рекомендаціями. Провела дослідження конкурентів, зібрала персону та journey map, спроєктувала екрани.»; RentFlow: «A learning project: B2B SaaS for managing rentals. I worked through the property manager persona and created the screens for their work.» / UA «Навчальний проєкт: B2B SaaS для керування орендою. Пропрацювала персону менеджера й створила екрани для його роботи.»; редизайн: «I redesigned the catalogue, filters and the property page.» / UA «Перепроєктувала каталог, фільтри й сторінку об'єкта.»).
## 4. about-approach

Об'єднана секція «03» на місці колишніх about-drive («Що мене рухає») і about-can («Що можу робити»). Стоїть після about-work.

- **id:** `about-approach`.
- **Підпис розділу:** «03» (курсив із засічками, `accent`) і «My approach» / «Мій підхід» (`font-serif text-lead`), тонка лінія `border-line` до правого краю контейнера, як у «02».
- **Великий заголовок:** `font-serif text-heading`, від lg у колонках 1–8, на кілька рядків. EN «Where logic meets *visual character*.» / UA «Де логіка зустрічається з *візуальним характером*.», виділене слово курсивом (`<em>`). Нижче lg розмір 2/3 токена. Під заголовком тонка лінія `border-line` на всю ширину контейнера.
- **Ліва колонка** (від lg колонки 1–5): підпис «WHAT DRIVES ME» / «ЩО МЕНЕ РУХАЄ» (`text-caption`, великі літери, `ink-muted`) і абзац (`text-body`, від md `text-lead`, `ink-muted`, від lg ширина 7/8 колонки). EN: «I like it when a user moves easily from choice to result and immediately finds the function they need. I want to influence the product as a whole: the link between idea, logic, visual character and implementation.» UA: «Мені подобається, коли користувач легко проходить шлях від вибору до результату й одразу знаходить потрібну функцію. Хочу впливати на продукт у цілому: на зв'язок між ідеєю, логікою, візуальним характером і реалізацією.»
- **Права колонка** (від lg колонки 7–12): підпис «WHAT I CAN DO» / «ЩО МОЖУ РОБИТИ» у тому ж стилі і три рядки між тонкими лініями `border-line`: курсивний номер 01/02/03 (`accent`), назва (`font-serif text-lead` × 1,2 від lg, `ink`; номер вирівняний по базовій лінії першого рядка назви) і короткий опис (`text-body`, `ink-muted`). Верх лівої й правої колонок на одній лінії.

| № | EN | UA |
| --- | --- | --- |
| 01 | Structure: Information structure and navigation. | Структура: Структура інформації та навігація. |
| 02 | Interface: Finished screens in Figma. | Інтерфейс: Готові екрани у Figma. |
| 03 | Adaptation: Responsive layouts for desktop, tablet and mobile. | Адаптація: Адаптивні макети для десктопу, планшета й мобільного. |

Під абзацом лівої колонки речення шрифтом із засічками (`font-serif text-lead`, колір `ink`, відступ зверху 32 px): EN «I'm drawn to tasks where a complex process has to be made clear, like trip planning or rental management.» / UA «Мене тягне до задач, де складний процес треба зробити зрозумілим, як планування подорожі чи керування орендою.» Рядка тегів під списком праворуч немає (його зміст у цьому реченні).

- **Графіка** (від lg, позаду тексту, aria-hidden, колір `line`, приглушено): праворуч угорі дві дуги з однією крапкою `accent` (центр за верхнім правим кутом секції) і ліворуч унизу дві дуги з однією крапкою (центр за нижнім лівим кутом).
- **Поява:** `data-reveal`. **Нижче lg** одна колонка: заголовок, «What drives me», «What I can do» зі списком.
- Компоненти: `AboutApproach.tsx`, `AboutApproachOrbits.tsx`; старі `AboutDrive`, `AboutCan`, `AboutTextSection` видалені.
## 5. about-facts

Секція «04».

- **id:** `about-facts`.
- **Підпис розділу:** «04» (курсив із засічками, `accent`) і «A few facts about me» / «Кілька фактів про мене» (`font-serif text-lead`), тонка лінія `border-line` до правого краю контейнера.
- **Рядки:** чотири широкі рядки на всю ширину контейнера, кожен між тонкими лініями `border-line`. Від lg в рядку (сітка 12 колонок, номер, слово й опис по центру висоти рядка, відступ рядка зверху й знизу 32 px, висота рядка близько 120–150 px): курсивний номер 01–04 (колонка 1, `text-lead`, `accent`), слово (колонки 2–5, `font-serif`, `text-heading` × 0,76, близько 38 px на 1440, менше за заголовок секції 03, колір `ink`, усі слова одного кольору) і опис (колонки 6–12, однаковий лівий край у всіх рядках, `text-body`, міжряддя 1,7, колір `ink-muted`). Нижче lg слово й опис один під одним (на 768 слово `text-heading`, на 375 2/3 цього токена).
- **Наведення й фокус на рядку:** дуже легкий градієнт фону від `surface` до прозорого, під словом лінія `accent` довжиною 64 px; плавно (0,3 с), при `prefers-reduced-motion` без руху. Рядки не клікабельні.
- **Графіка:** тиха, від lg, позаду тексту (aria-hidden): дві дуги (суцільна й пунктирна, колір `line`) з центром за нижнім правим кутом секції й одна крапка `accent` у порожній смузі бічного поля праворуч від тексту.
- **Поява:** `data-reveal`, рядки по черзі.
- **Тексти** (`about.ts`, `facts.items`: `number`, `word`, `text`):

| № | Слово EN / UA | Опис EN | Опис UA |
| --- | --- | --- | --- |
| 01 | Refinement / Вимогливість | Demanding of my work: I notice weak spots and improve them through iterations. | Вимоглива до своєї роботи: помічаю слабкі місця й покращую їх ітераціями. |
| 02 | Restraint / Стриманість | I'm drawn to an expressive, restrained aesthetic: typography, proportions, space. | Мені близька виразна, стримана естетика: типографіка, пропорції, простір. |
| 03 | AI workflow / Робота з AI | I work with AI agents on visuals and code. I put this portfolio together, from design system to finished page, working with them. | Працюю з AI-агентами: залучаю їх до візуальних матеріалів і коду. Сайт-портфоліо зібрала від дизайн-системи до готової сторінки, працюючи з ними. |
| 04 | Languages / Мови | I'm learning English and French to broaden my professional options. | Вивчаю англійську та французьку, щоб розширити професійні можливості. |
## 6. about-cta

- **id:** `about-cta`.
- **Панель:** весь блок (заклик і кнопка) у виділеній панелі: фон `surface`, тонка рамка `border-line`, без тіней, внутрішні відступи по периметру `gutter`. Панель на всю ширину контейнера.
- **Зміст** (`cta`: `before`, `accent`, `after`): EN «If your team is looking for a junior designer, get in touch.», UA «Якщо у вашій команді шукають junior-дизайнера, напишіть мені.» Фраза в кінці («get in touch» / «напишіть мені») курсивом Playfair Display кольором `accent`, решта `ink`. Кнопка `Button` (`primary`, `lg`, `withArrow`) з `href="/contact"`: напис як на головній, EN «Get in touch», UA «Зв'язатися» (`home.ts`, `touch`).
- **Заклик:** `font-serif`, від lg розмір `text-lead` × 1,5 (близько 25,5 px на 1440 і 1024; сам `text-lead` на цих ширинах 17 px, замало для заголовка; проміжного токена немає), міжряддя 1,35, 1–2 рядки; нижче lg 2/3 токена `heading` (32 px); `text-balance`.
- **Українська версія** від lg в один рядок (`white-space: nowrap`, без балансу), кнопка лишається праворуч; між 1024 і 1279 px розмір 1,1 токена `lead` (близько 18,7 px), щоб рядок вмістився поряд із кнопкою. Англійська версія без змін.
- **Поведінка:** від `lg` заклик ліворуч (колонки 1–7 всередині панелі), кнопка праворуч по центру висоти; нижче lg заклик над кнопкою, на 375 кнопка на всю ширину.
- **Графіка:** орбіти й світіння в правому нижньому куті секції поверх панелі, але під текстом і кнопкою.
- **Залежність:** сторінка `/contact` існує (форма заявки).
## Метадані сторінки

`export const metadata` у `src/app/about/page.tsx` за зразком головної (статичні, англійською): title «Victoria Mudrytska — About me», description «I design interfaces that make it easy to get from choice to result.» Мови `<html lang>` виставляє `SiteShell`.

## Готові підготовчі кроки

- `Button` має атрибут `href` (рендериться як `next/link`, без `<a>` усередині `<button>`), історія `AsLink` і оновлена документація в Storybook.
- Фото стиснуте до `src/assets/portrait.jpg` (1122×1402, JPEG 85%, 166 КБ).
- «About» у шапці й футері веде на `/about` (`SiteShell.tsx`, `home.ts`, [layout.md](layout.md)).

## Відкриті питання

- Секція About на головній поки лишається як є (її скоротимо пізніше до короткого заклику з посиланням на `/about`).
- Підсвічування активного пункту навігації за шляхом: окремий крок.
