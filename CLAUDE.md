@AGENTS.md

# Портфоліо: дизайн-система

## Проєкт і стек

Сайт-портфоліо (англійська основна мова, українська друга). Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Storybook 10.

- `src/app`: сторінки й розкладка (`page.tsx`, `HomeScreen.tsx`, `home.css`, `fonts.ts`, `globals.css`).
- `src/components/<Назва>/`: компоненти дизайн-системи.
- `src/content`: тексти (`home.ts`), вибір мови (`useLanguage.ts`, localStorage, ключ `lang`).
- `src/assets`: картинки й SVG.
- Команди: `npm run dev`, `npm run storybook` (порт 6006), `npm run lint`, `npm run build`.

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт (Vercel публікує кожен пуш), тому перед пушем питай мене.

## Анімації (GSAP)

Для анімацій використовуємо GSAP (пакети `gsap` і `@gsap/react`). Офіційні скіли GSAP лежать у `.claude/skills/` (`gsap-core`, `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline` та інші): перед написанням анімацій читати відповідний. Правила руху саме цього сайту зібрані в скілі [portfolio-motion](.claude/skills/portfolio-motion/SKILL.md) (де код і `"use client"`, поява при прокрутці, сітка кейсів, мікровзаємодії на Tailwind, перехід між сторінками, `prefers-reduced-motion`, тривалості, слова заголовка, контур фокуса, що не чіпати): читати його разом зі скілом GSAP щоразу, коли додаєш чи міняєш рух.

- Підключення в одному місці: [src/lib/gsap.ts](src/lib/gsap.ts) реєструє `useGSAP` і `ScrollTrigger`. Імпортувати `gsap`, `ScrollTrigger`, `useGSAP` лише звідти, не з пакетів напряму.
- Код анімації пишемо в клієнтському компоненті екрана чи секції (`"use client"`) через `useGSAP(() => {...}, { scope: ref })`: так GSAP не запускається на сервері й сам прибирає анімації при виході зі сторінки. Цілі шукаємо в межах `scope`, без глобальних селекторів.
- Поява першого екрана на всіх сторінках (/, /about, /contact, /work, /work/[slug]): хук [src/lib/useIntro.ts](src/lib/useIntro.ts) і компонент [src/lib/SplitWords.tsx](src/lib/SplitWords.tsx). Корінь сторінки (`main`) має `data-intro-root` і ref для `useIntro(ref)`; елементи першого екрана мають `data-intro="label | title | text | action | media | visual"` (заголовок по словах через `SplitWords`; `media` розкривається згори вниз; `visual` лише проявляється, так з'являється орбіта /work без зміни її руху). Увесь вихід до 1,5 с. До запуску елементи ховає CSS у кінці `globals.css` (правило `[data-intro-root]:not([data-intro-ready])`, запобіжник показує їх через 1,5 с, якщо скрипт не запрацював), тож екран не блимає. Анімуються лише `opacity`, `transform` і `clip-path`, розкладка не зсувається. На першому екрані `data-reveal` не вживаємо: його лишаємо для появи при прокрутці нижче.
- Рух і `prefers-reduced-motion` (людям, які вимкнули анімації в системі, рух шкодить). Правило: при `reduce` лишаємо лише проявлення (`opacity`) і crossfade між сторінками, а все інше вимикаємо: зсуви (`y`, `x`, `yPercent`), масштаб (`scale`) і розкриття (`clip-path`) у появі першого екрана й при прокрутці, рух фото за скролом (паралакс), малювання ліній (вони просто видні), підйом і стиснення кнопок і карток при наведенні та натисканні (`motion-safe:` у Tailwind), обертання орбіти й паралакс за курсором на /work, масштаб стека карток на головній (там лишаються звичайні блоки одна під одною), `ribbon-float` і орбіти в «Про мене» та контактах. Контур фокуса з клавіатури не залежить від налаштування. У хуках GSAP (`useIntro`, `useScrollReveal`) одна гілка `gsap.matchMedia()` з умовами `motion` і `still`: проявлення спільне, а рух додається лише за `motion`. Новий рух (CSS-анімація, `transition` з `transform`, GSAP-твін зі зсувом чи масштабом) завжди пишемо так, щоб при `reduce` він вимикався, а проявлення лишалось.
- Анімуємо `opacity` і `transform` (`x`, `y`, `scale`), не розміри й відступи.
- Поява при прокрутці на всіх сторінках: хук [src/lib/useScrollReveal.ts](src/lib/useScrollReveal.ts) (GSAP ScrollTrigger, 0,75 с, кожен елемент один раз). Його викликають `HomeScreen`, `AboutScreen`, `ContactScreen`, `WorkScreen`, `CaseScreen` і `Footer`; корінь має `data-scroll-root`. Сторінки з Keystatic (`page.tsx`, `CaseBody.tsx`) лишаються серверними: у них лише атрибути, самі анімації в клієнтських екранах. Атрибути:
  - `data-reveal`: блок, абзац, рядок списку чи картка; кілька, що потрапили у вікно разом, виходять по черзі. `data-reveal="fade"` лише проявляється, `"left"` і `"right"` від xl виїжджають збоку;
  - `data-scroll="words"`: заголовок із `SplitWords`, з'являється по словах;
  - `data-scroll="photo"`: рамка фото розкривається згори вниз і трохи рухається за скролом;
  - `data-line`: верхня межа `border-t` малюється зліва направо через змінну `--p` (не вішати на елементи, які самі вживають `::before`).
  Усе всередині `data-intro` хук пропускає. Приховування до запуску й запобіжник на 1,5 с лежать у кінці `globals.css`. Початок `clamp(top 90%)`, щоб елементи біля кінця сторінки теж з'являлись; `once: true` і `overwrite: true` у цих твінах не вживати: вони зупиняють анімацію посередині. Липкий стек карток `SelectedWork` і рух орбіти /work не чіпаємо, анімується лише поява інших елементів. Старі правила `*--motion` у CSS (`About.css`, `AboutPage.css`, `Contacts.css`, `Footer.css`, `Work.css`, `WorkPage.css`) більше не вживаються.
- Колір, відступи й радіуси в анімаціях беруться з тих самих токенів `@theme`; жорстких значень кольору в коді анімацій немає.

## Кольори

Єдине джерело: блок `@theme` у `src/app/globals.css`. Стандартна палітра Tailwind скинута (`--color-*: initial`), тому працюють лише ці вісім:

| Токен | Класи | Для чого |
| --- | --- | --- |
| `canvas` | `bg-canvas`, `text-canvas` | фон сторінки; текст на світлому (кнопка primary, шапка) |
| `surface` | `bg-surface` | піднята поверхня: поле форми, картка |
| `line` | `border-line` | тонкі розділювачі; межа вимкнених елементів |
| `accent` | `bg-accent`, `border-accent` | світла шапка, кнопка primary, контур фокусу |
| `glow` | `var(--color-glow)`, `*-glow` | світіння кнопок за курсором |
| `ink` | `text-ink` | основний текст |
| `ink-muted` | `text-ink-muted`, `border-ink-muted` | другорядний текст, плейсхолдер, межа поля й кнопки без заливки |
| `danger` | `text-danger`, `border-danger` | текст помилки й межа поля в стані помилки |

## Типографіка

- Шрифти (`src/app/fonts.ts`, з кирилицею): `font-sans` (Onest), `font-display` (Manrope 800), `font-serif` (Playfair Display, є курсив).
- Розміри (сім основних і десять для /work), висота рядка, трекінг і жирність задані парами в `@theme`:
  - `text-caption` (13 px), `text-body` (17 px), `text-nav` (16 px), `text-small` (15 px);
  - `text-hero` (56–80 px): лише заголовок hero на /work від lg (`text-heading lg:text-hero`), щоб «Three projects.» був в одному рядку у вузькій колонці;
  - `text-hero-lead` (24 px), `text-hero-body` (20 px), `text-hero-caption` (14 px): абзаци, значення й підписи показників у hero /work від lg;
  - `text-case-title` (48–64 px) і `text-case-number` (72–96 px): назва й контурний номер кейсу в списку зигзагом на /work від xl;
  - сторінка кейсу /work/[slug]: `text-case-name` (40–80 px), `text-case-section` (32–46 px), `text-case-text` (17 px), `text-case-lead` (21,6), `text-case-fact` (20), `text-case-name-sm` (32–56), `text-case-body` (20), `text-case-bignum` (72–128), `text-case-value` (30 px); токени `max-w-case`, `max-w-cover` (32rem), `max-w-cover-lg` (46rem), `max-w-column` (44rem), `max-w-copy` (34rem), `max-w-figure` (28rem), `max-h-tall`, `min-h-fold`, `py-block`;
  - плавні від ширини вікна: `text-lead` (17–22 px), `text-heading` (48–68 px), `text-display` (72–95 px, жирність 800).
- `text-nav`: пункти меню й мова в шапці на широкому екрані. `text-small`: текст кнопок і статус на широкому екрані (`md:text-small`, нижче `text-body`).
- Приклад: `font-display text-display`, `font-serif italic text-heading`, `text-lead text-ink-muted`.

## Відступи, радіуси й пропорції

- Відступи (числа в класах): `2`=8 px, `3`=12, `4`=16, `6`=24, `8`=32. Приклади: `p-4`, `gap-2`, `px-8 py-3`, `mt-6`.
- Токени розкладки сторінки: `section` (6rem, між секціями), `gutter` (бічне поле, 32–64 px, `px-gutter`), `header` (`h-header`, `scroll-mt-header`: 88 px на планшеті, 80 px від 1024 px), `nav` (`gap-nav`), `stack` (`mt-stack`), `logo` (`w-logo`), `button-lg`, `button-lg-h`, `button-md`, `button-md-h`.
- Ширини: `max-w-content` (80rem), `w-ribbon` (48.9vw), `max-w-lead`, `max-w-prose` (45rem, колонка тексту кейсу).
- Домовленість про ширини екрана: перевіряємо чотири: 375 px (телефон), 768 px (планшет, брейкпоінт `md`), 1024 px (ноутбук, брейкпоінт `lg`), 1440 px (широкий екран). Нижче `md` меню в бургері, шапка за висотою вмісту; від `md` шапка висотою `header` (88 px), від `lg` 80 px; від `lg` перший екран у два стовпці. Інших брейкпоінтів не додаємо, поведінку кожної секції описано в [docs/homepage.md](docs/homepage.md).
- Секції сторінки лежать у `src/components/sections/` (Hero, About, Work, Contacts, Footer), кожна з якорем-`id` з опису й `scroll-mt-header`.
- Радіуси: `rounded-control`, `rounded-card` (обидва 0, кути прямі).
- Пропорції картинок: `aspect-cover` (3/2), `aspect-portrait` (4/5), `aspect-ribbon` (728/465), `aspect-logo` (67/42).

## Компоненти

Кожен у своїй теці `src/components/<Назва>/` з історією `<Назва>.stories.tsx` (Controls, Docs). Storybook: розділ Components.

- **Button**: `variant` (`primary`, `secondary`), `size` (`md`, `lg`), `withArrow`, `disabled`, `disabledReason`, `href` (з ним це посилання `next/link` з тим самим виглядом). Стани: default, hover (світло за курсором, підйом), focus-visible, active, disabled. Ефекти в `Button.css`.
- **FormField**: `label`, `id`, `invalid`, `errorMessage`, `disabled`, `disabledReason`, решта атрибутів `input`. Стани: default, hover, focus, error (`aria-invalid`, `aria-describedby`), disabled.
- **Header**: `items`, `activeHref`, `actions`, `name`, `role`, `logoHref`. Фон `accent`, висота 88 px (від 1024 px 80 px), Logo ліворуч, Navigation праворуч.
- **Logo**: `showName`, `name`, `role`, `href`, `label`. Знак з `src/assets/logo-vm.png`.
- **Navigation**: `items`, `activeHref` (`aria-current="page"`), `actions`, `openLabel`, `closeLabel`. На вузькому екрані бургер (`aria-expanded`, `aria-controls`), закривається Escape, кліком на пункт і повторним натиском на бургер.
- **LanguageSwitch**: `value` (`EN`, `UA`), `onChange`, `label`, `englishLabel`, `ukrainianLabel`. Керований, активна мова з `aria-current="true"`.
- **WorkCard**: `title`, `description`, `href`, `image`, `imageAlt`. Уся картка є посиланням, обкладинка `aspect-cover`, кути `rounded-card`.

## Правила

- Кольори, розміри тексту, радіуси й пропорції беруться тільки з токенів `@theme`. Hex, rgb, px і rem пишемо лише там.
- Класи, яких немає в `@theme` (`text-white`, `bg-black`, `bg-blue-600`, `text-sm`), не використовувати: невідомий клас мовчки не працює.
- Відступи в компонентах тільки з кроків 8, 12, 16, 24 і 32 px (числа 2, 3, 4, 6, 8 у класах). Токени розкладки (`gutter`, `section`, `header`, `stack` тощо) лише на сторінках.
- Довільні значення в квадратних дужках (`p-[13px]`, `h-[150px]`, `text-[#fff]`) заборонені.
- Нові кольори не додавати. Нові розміри тексту не додавати без потреби: кожен має використовуватись щонайменше двічі.
- Використовувати готові компоненти, а не вигадувати нові. Сторінка складається з Header, Logo, Navigation, LanguageSwitch, Button.
- Кожен інтерактивний елемент має стани default, hover, focus, disabled; поле форми ще й помилку.
- Вимкнена кнопка через `aria-disabled` з видимим поясненням (`disabledReason`), не через атрибут `disabled`.
- Картинки лежать у `src/assets` і імпортуються в код. Зовнішніх немає.
- Після змін у компонентах оновлювати його історію й документацію в Storybook; після змін токенів перевіряти сторінку Foundations/Tokens.
- Шапка і футер — лише в [src/app/(site)/layout.tsx](src/app/(site)/layout.tsx) (через `SiteShell`), сторінки їх не повторюють. Якорі в них пишемо з `/` (`/#work`), щоб працювали з будь-якої сторінки.
- Плавний перехід між сторінками (crossfade 300 мс) робить `SiteShell`: перехоплює клік по внутрішньому посиланню й запускає навігацію всередині `document.startViewTransition` (стилі в кінці `globals.css`; `next.config` не змінюється). Шапка (`#top`) і футер (`#footer`) мають власні імена переходу без анімації, тож не блимають. `/keystatic`, `/api` і `/storybook` не чіпаємо. Адреси сторінок у посиланнях пишемо зі слешем у кінці (`/about/`, `/work/`, `/contact/`), інакше перехід іде через перенаправлення. Crossfade лишається і при `prefers-reduced-motion` (це лише проявлення, без руху).

## Форма заявки

Форма в секції contacts (`src/components/sections/Contacts.tsx`). Тексти форми беруться тільки з `docs/homepage.md`, розділ 5, нічого не вигадувати; запасні тексти лежать у `home.ts` і перелічені в docs.

- Перевірка на кліку «Send», `noValidate`, без підказок браузера. Кнопка не вимкнена, поки поля порожні. Обов'язкові: ім'я, пошта (формат), повідомлення; повідомлення до 1000 символів (і `maxLength` у полі).
- Підказка під Message видима, поки немає помилки в полі; при помилці її замінює текст помилки.
- Помилки: підсумок над формою (`role="alert"`), біля поля свій текст (`aria-invalid`, `aria-describedby`, `aria-live`), фокус на перше поле з помилкою, введене не очищається.
- Пастка для ботів: одне приховане поле `website` поза екраном, `tabIndex -1`, `aria-hidden`, `autocomplete="off"`; якщо заповнене, форма показує успіх і нічого не робить.
- Подвійний сабміт заборонений: під час надсилання кнопка вимкнена («Sending…») і повтор блокується в коді.
- Успіх: повідомлення під кнопкою (`role="status"`), поля очищаються. Збій відправки: введене лишається, показується повідомлення про збій із запасною поштою (текст із `home.ts`), не «Дякую».
- Відправка: Server Action `sendContact` (`src/app/actions/contact.ts`) через Resend. Сервер перевіряє ті самі правила, що форма (тексти помилок з `home.ts`), пастка `website` на сервері дає «успіх» без листа, один ключ натискання дає один лист (ключ `token` + `Idempotency-Key`). Лист: від `onboarding@resend.dev`, до адреси зі змінної `RESEND_TO_EMAIL` (запасна: пошта з `home.ts`, `contactSection.email`), тема «Заявка з сайту від {ім'я}», `reply-to` = пошта з форми; переноси рядка з теми й `reply-to` прибираються. Технічних деталей помилок, ключа й вмісту листа в логах немає.
- Змінні середовища форми: `RESEND_API_KEY` (ключ) і `RESEND_TO_EMAIL` (одержувач). Обидві лише на сервері, на Vercel додаються в Environment Variables окремо.
- Ключ Resend: лише змінна середовища `RESEND_API_KEY` (локально в `.env.local`, на Vercel в Environment Variables). Значення ніколи не потрапляє в репозиторій, код, документацію, коміти, логи й браузерні змінні (без префікса `NEXT_PUBLIC`). Файли `.env` і `.env.local` не відкривати, не читати й не виводити; ігнорування git перевіряється командою `git check-ignore .env.local`.

## CMS Keystatic

Адмінка для кейсів, поки в локальному режимі (`storage: { kind: "local" }`), до GitHub підключимо пізніше.

- Адмінка: http://localhost:3000/keystatic (з `npm run dev`). Відкривати через Dashboard; пряме оновлення сторінки на глибокій адресі дає «Not found» через `trailingSlash`.
- Конфіг: [keystatic.config.ts](keystatic.config.ts) у корені. Колекція `work`, поля й підказки англійською. Slug окремим полем, лише `a-z`, цифри й дефіс (регулярний вираз у конфігу).
- Українські поля кейсу: `subtitleUk`, `roleUk`, `tagsUk`, `shortDescriptionUk`, `coverAltUk`, `contentUk` (файл `contentUk.mdoc` поруч з `index.mdoc`, картинки спільні з англійським текстом, `public/images/work/<slug>/`; нова українська картинка потребує іншої назви файлу). Усі необов'язкові: при UA показується заповнене, порожнє поле лишає англійське (`work/localize.ts`, `[slug]/CaseLanguage.tsx`). Назва кейсу й метадані лише англійські.
- Кейси: `src/content/work/<slug>/index.mdoc` (поля у frontmatter, текст кейсу під ними). Чернетка (`draft: true`) на сайті ховається.
- Сторінка `/work` (`src/app/(site)/work/`): список кейсів через Keystatic reader (`createReader`), лише `draft: false`, за `order`. Читання в `"use cache"` з `cacheLife("max")` (потрібно для `cacheComponents`), тож список фіксується збіркою; у dev нові кейси з адмінки видно після перезапуску сервера. Тексти сторінки в `src/content/work.ts` (EN/UA), кейси англійською. Структура `/work`: `page.tsx` (сервер) віддає кейси в клієнтський `WorkScreen.tsx`, який має дві частини. 1) Hero (контейнер як на /about: `px-4 md:px-gutter` без `max-w-content`, тож ліва межа збігається з логотипом; від lg сітка з 20 колонок, текст 9, орбіта 11): ліворуч заголовок Playfair із курсивним рядком, два абзаци, три показники (Cases — кількість опублікованих, Focus, Tool); праворуч велика орбіта `WorkOrbit.tsx` (клієнтська; права колонка `col-span-7 -mr-gutter`, зовнішнє коло ≈720 px на 1440 px, до 768 px max, нижче lg на всю ширину: від md під текстом, на телефоні над заголовком (`max-md:order-first`)): чотири кола з рівними відстанями (два пунктирні повільно обертаються, одне товще; точки проєктів на колах 2 і 3) і вісім тьмяних декоративних точок, світіння «дихає» 9 с, при виборі іншого кейсу від центру розходиться хвиля, паралакс за курсором над hero (лише від lg з мишею), верх hero як на /about (`pt-stack`), ліва колонка один компактний блок з відступами по 24 px, колонка `max-w-hero-text` (40rem, заголовок `text-hero` 56–80 px у три рядки), від lg вирівняна по верху й опущена на 9,8% висоти hero (`lg:self-start lg:top-59/600`), орбіта зсунута ліворуч візуально на `gutter` через `lg:-translate-x-gutter` на її обгортці (правий край обгортки орбіти на правому краї контенту, як кнопка «Get in touch»); сама орбіта від lg на 5% ширша (`lg:w-21/20`, обкладинка компенсована) і зсунута вправо на 2,5% власної ширини (`lg:translate-x-1/40`) (grid і колонки не змінюються), показники Cases / Focus / Tool за шириною вмісту, розподілені по ширині колонки (`justify-between`), обкладинка ≈37% діаметра, група обкладинка-назва-посилання по центру орбіти; обкладинка в центрі теж посилання на кейс; усе без залежностей, CSS у `WorkPage.css` + `pointermove` у `WorkOrbit.tsx`. Теплим світінням, по точці на кейс, точки ходять колами, підписи завжди рівні (плече обертається, точка проти нього), пауза при hover і фокусі, точка-кнопка `aria-pressed` із зоною кліку 44 px (`size-hit`) вибирає кейс, підписи коротші через `orbitShortNames` (slug → підпис) у `work.ts`, точки 14 px (вибрана 18), у центрі обкладинка 45% діаметра цілою (`object-contain` у рамці), назва й «Open case», плавна зміна 0.5 s. 2) Список кейсів зигзагом (той самий контейнер, що й hero: `px-4 md:px-gutter`; від xl (1280 px; на 1024, 768 і 375 px одна колонка) сітка з 50 колонок без gap: фото 29 (58%), проміжок 3 (6%), текст 18 (36%), `items-start`): фото (природні пропорції, hover scale 1.04 у рамці) і текст (контурний номер, назва, опис, теги, Role/Year, посилання) по черзі ліворуч і праворуч; нижче xl одна колонка. Поява при прокрутці через `useReveal` (`wk--motion`, один раз; від xl з країв, нижче знизу вгору), `main` має `overflow-x-clip`, бо елементи до появи зсунуті вбік. Стилі руху в `WorkPage.css`, при `prefers-reduced-motion` рух і анімація вимкнені. Токени: `hit`, `dot`, `dot-lg`, `orbit-label`, `max-w-orbit`, `0` у `--spacing-*` (потрібен для `inset-0`, бо `--spacing` скинуто). Картка кейсу `WorkCard` (`image` приймає шлях із `public`, `imageFit="contain"`, `meta`, `tags`) тепер лише в блоці «Other work» на сторінці кейсу. Сторінка кейсу `/work/[slug]` (`src/app/(site)/work/[slug]/`): `page.tsx` (читання за slug, `notFound` для відсутнього або чернетки, `generateStaticParams` лише для опублікованих), `CaseScreen.tsx` (клієнтський; контейнер як на «Про мене»; перший екран від lg `lg:min-h-fold`: зліва мітка, подвійна назва `text-case-name` (80 px на 1440; `name` прямо, `subtitle` курсивом; якщо назва займає понад 3 рядки або лінія переноситься, клієнтський код переходить на `text-case-name-sm` 32–56 px), опис `text-case-lead`, «← All work» під описом, опис до `max-w-desc` 30rem (3 рядки), унизу лінія на всю ширину колонки, під нею Role на всю ширину, нижче Year і Topics двома колонками (сітка з 4, Topics займає 3; теги Topics окремими елементами з роздільником «·» лише всередині рядка (його ховає клієнтський код, коли наступний тег на новому рядку), лінія до відступу перед обкладинкою (`lg:-mr-8`), `text-case-fact` 20 px), нижній відступ `lg:pb-bottom` 3rem; справа обкладинка до `max-w-cover-lg` 46rem цілою, рамка щільно по картинці, по центру колонки; «Other work» рядками; внизу `AboutCta`), `CaseBody.tsx` (сервер, кеш: вміст за порядком у блоки «група тексту, потім група картинок»; блок майже на екран: колонка картинок на всю решту ширини контейнера (клас `.case-block` у `WorkPage.css`: від lg колонка тексту до 34rem і не більше 45%, відступ 2rem, від xl 4rem; композиція екранів по лівому краю колонки), панелі інших картинок, висока не вища за `max-h-tall` 80svh, і текст `text-case-body` (20 px, до `max-w-copy` 34rem) по центру колонки з великим контурним номером `text-case-bignum`, лінією й декором, що чергується (непарні блоки кола `Rings`, парні тонкі діагональні лінії `Lines`); вертикальні екрани телефонів (висота ≥ 1.5 ширини) без панелей, з `rounded-phone` і `shadow-phone`, збираються в композицію в колонці картинки (`PhoneComposition`: 2 у ряд, 3 у ряд, 4 сіткою 2×2, парні екрани нижче на `mt-phone` 2.5rem; на 375 px по 2 в ряд), 5-й і далі окремим рядом під блоком (`PhoneRow`); решта картинок: перша група в колонці картинки, друга під текстом без рамки й панелі на ширину колонки тексту (відступ 2rem), решта (3+) сіткою під блоком (3/2/1 колонки, висока до `max-w-tall-grid` 60svh); блок 1 картинки ліворуч, 2 навпаки; компактні блоки (клас `.case-block-w`, текст ~40%): змішана композиція вайфреймів (горизонтальна картинка й понад 4 екрани): верхній ряд: текст ~40% ліворуч, праворуч на рівні номера user flow (мітка «User flow»), вписаний у висоту колонки з текстом (низ збігається з низом тексту); під рядом на повну ширину мітка «Wireframes» і `WireframeGrid` (від lg усі екрани одним рядом порівну на всю ширину, на 768 px по 7 у два ряди, на 375 px по 4; проміжок 0.5rem; екрани `brightness-125`), а для 3+ екранів `ScreensComposition` (3 екрани до 13rem і 28rem, середній нижче, решта рядом до 8rem); горизонтальна лінія `---` у тексті з адмінки розділяє блоки; порожній бік заповнює той самий декор блока; нижче lg текст, потім картинки), є metadata (`generateMetadata`, розмір `og:image` рахується в кешованому `getCase`). Орбіти на сторінці кейсу немає; спільні кола `OrbitRings.tsx` використовує лише орбіта /work.
- Картинки кейсів: `public/images/work/<slug>/`. Теку зі slug додає сам Keystatic, `{slug}` у шляху не пишемо.
- Два кореневі layout через route groups: `src/app/(site)/layout.tsx` (сайт, шрифти, `globals.css`, `SiteShell`) і `src/app/(keystatic)/layout.tsx` (адмінка на весь екран без шапки, футера й фону). Сторінки сайту лежать у `src/app/(site)/`, їхні адреси не змінилися. Маршрути адмінки: `src/app/(keystatic)/keystatic/` і `src/app/(keystatic)/api/keystatic/`.

## Посилання

- План сайту: [plan.md](plan.md)
- Опис головної сторінки: [docs/homepage.md](docs/homepage.md)
- Спільне для всіх сторінок (навігація й футер): [docs/layout.md](docs/layout.md)
- Опис сторінки «Про мене» (`/about`): [docs/about.md](docs/about.md)
- Опис сторінки «Контакти» (`/contact`): [docs/contact.md](docs/contact.md)
- Storybook: `npm run storybook`, http://localhost:6006 (Components, Foundations/Tokens)
- Storybook, публічна адреса: https://portfolio-demo-ten-indol.vercel.app/storybook/
