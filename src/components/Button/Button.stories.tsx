import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useArgs, useEffect } from "storybook/preview-api";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  decorators: [
    // primary стоїть на фоні canvas, secondary ("Get in touch") на світлому фоні accent, як на сайті.
    (Story, context) => (
      <div className={context.args.variant === "secondary" ? "bg-accent p-8" : "bg-canvas p-8"}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: `
Кнопка для дій: перейти до робіт, написати мені, надіслати форму. Головна дія на екрані одна (\`primary\`), решта \`secondary\`.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`variant\` | \`primary\`, \`secondary\` | \`primary\` |
| \`size\` | \`md\`, \`lg\` | \`md\` (в історії Storybook за замовчуванням \`lg\`) |
| \`fullWidth\` | \`true\`, \`false\`: кнопка на всю ширину контейнера (форми, телефон) | \`false\` |
| \`arrowAtEdge\` | \`true\`, \`false\`: стрілка завжди видима біля правого краю, напис по центру, при наведенні стрілка зсувається вправо (разом із \`withArrow\`, для кнопки на всю ширину) | \`false\` |
| \`withArrow\` | \`true\`, \`false\` | \`false\` (в історії Storybook вибір \`primary\` вмикає стрілку, а \`secondary\` вимикає) |
| \`disabled\` | \`true\`, \`false\` | \`false\` |
| \`disabledReason\` | видимий текст під вимкненою кнопкою: чому вона вимкнена. Порожній рядок ховає пояснення (стан «Sending…» у формі, де причина видна з напису) | англійською: недоступна дія |
| \`href\` | адреса переходу: кнопка стає посиланням (\`next/link\`), а не \`<button>\` | немає (рендериться \`<button>\`) |
| \`children\` | текст кнопки | немає |

Решта атрибутів \`button\` (\`onClick\`, \`type\`, \`aria-label\`) передаються далі. \`type\` за замовчуванням \`button\`. З \`href\` до посилання передаються \`id\`, \`aria-label\` і \`onClick\`, \`type\` не використовується.

### Варіанти і стани

- \`primary\`: заливка \`accent\`, текст \`canvas\`. Насичене персикове світло за курсором.
- \`secondary\` (кнопка «Get in touch» зі старого сайту): темна заливка \`canvas\`, текст \`ink\`, помітної рамки немає (межа кольору заливки). Призначена для світлого фону, у Storybook показана на \`accent\`. Тепле персикове світло за курсором із токена \`glow\`: коло вдвічі менше, ніж у \`primary\`, м'яке, без білого центру (центр 55%). При наведенні під кнопкою м'яка тінь з \`canvas\`. Стрілки за замовчуванням немає, текст по центру. Поведінка така сама, як у \`primary\`: світло йде за мишею, підйом, натискання, \`prefers-reduced-motion\`.
- Стани на Tailwind (класи в \`Button.tsx\`): наведення й натискання плавні, \`transition duration-200 ease-out\` (200 мс, без різких стрибків); контур фокусу плавності не має:
  - **Наведення** (\`hover\`): підйом на 1 px (\`-translate-y-px\`), далі світло, тінь і стрілка з \`Button.css\`. Лише там, де є справжній вказівник.
  - **Фокус з клавіатури** (\`focus-visible\`): контур 2 px з'являється одразу, без плавного проявлення й без руху: \`outline-0\` у спокої, \`focus-visible:outline-2\` на фокусі, колір сталий (\`outline-accent\` у \`primary\`, \`outline-canvas\` у \`secondary\`), відступ завжди 2 px (\`outline-offset-2\`). Властивості outline не входять у \`transition\`, тож анімації немає. Від кліку мишею контур не з'являється.
  - **Натискання** (\`active\`): підйом знімається, кнопка стискається (\`scale-95\`), додається внутрішня тінь з \`Button.css\`. Працює й на дотикових екранах.
  - **Вимкнена** (\`aria-disabled\`): жоден з цих станів не спрацьовує (\`not-aria-disabled:\`).
  - **Зменшений рух** (\`prefers-reduced-motion\`): без підйому й стиснення, лишається зміна кольору.
- Ефекти, яких Tailwind не вміє (стили в \`Button.css\`, усі кольори зі змінних токенів):
  - **Світло за курсором**: радіальний градієнт іде за мишкою (змінні \`--mx\` і \`--my\`, їх виставляє \`onMouseMove\`) і плавно з'являється при наведенні. У \`primary\`: центр \`ink\`, через суміш \`ink\` і \`glow\` до краю \`glow\`, радіус близько 120 px з токенів відступів; текст \`canvas\` на центрі 15,28:1, на середині 11,41:1, на краї \`glow\` 8,25:1. У \`secondary\`: світло з \`glow\`, радіус вдвічі менший (близько 60 px), центр 55% непрозорості, до середини 12%, далі зникає; текст \`ink\` на центрі 4,60:1, на середині не нижче 10:1. Усюди не нижче 4,5:1.
  - **Тінь при наведенні**: з'являється м'яка тінь: у \`secondary\` темна, з \`canvas\` (на світлому фоні вона видна), у \`primary\` світлий ореол з \`ink-muted\` (на темному фоні темна тінь була б невидимою). Стрілка (якщо є) проявляється плавно.
  - **Натискання**: внутрішня тінь (саме стиснення дає Tailwind, див. вище).
  - **Дотикові екрани**: наведення не залипає (ефекти лише там, де є справжній вказівник), натискання працює.
  - **Зменшений рух** (\`prefers-reduced-motion\`): без підйому, стиснення й тіней, світло нерухоме в центрі, лишається лише зміна кольору.
- \`md\`: відступи \`px-8 py-3\`, текст \`text-body\`, а від ширини \`md\` \`text-small\` (15 px); у \`secondary\` звичайної жирності, у \`primary\` середньої. Мінімальна ширина й висота з токенів \`button-md\` і \`button-md-h\` (плавні: на екрані 1920 px завширшки це 179 на 58 px, як кнопка «Get in touch» на старому сайті). \`lg\`: відступи \`px-8 py-3\`, текст так само \`text-small\`, мінімальна ширина й висота з токенів \`button-lg\` і \`button-lg-h\` (плавні: на екрані 1920 px завширшки це 300 на 59 px, як кнопка «View my work»); \`md\` менший.
- \`withArrow\`: поведінка як на старому сайті. У спокої текст стоїть точно по центру, справа порожнього місця немає. При наведенні й фокусі з клавіатури текст плавно зсувається вліво на половину (стрілка плюс відступ), а стрілка (пропорції 22 до 12, відступ від тексту крок 2) плавно з'являється справа. Текст і стрілка разом лишаються по центру, відступи до країв кнопки зліва й справа однакові. Стрілка позиціонується всередині кнопки й не займає місця, тож ширина кнопки не змінюється, сусідні елементи не рухаються. У вимкненій кнопці стрілки немає. При \`prefers-reduced-motion\` текст не зсувається, стрілка з'являється на місці без руху.
- Колір контуру фокусу залежить від фону, на якому стоїть кнопка: \`accent\` у \`primary\` (на \`canvas\`), \`canvas\` у \`secondary\` (на світлому фоні).
- \`disabled\`: заливка \`canvas\`, текст \`ink-muted\`, межа \`line\`. Під кнопкою з'являється видимий текст-пояснення (\`text-caption\`, \`ink-muted\`), зв'язаний з нею через \`aria-describedby\`. Кнопка лишається у фокусі, але натискання не спрацьовує. Атрибут \`disabled\` не використовується, щоб кнопку знаходила клавіатура й скрінрідер. Пояснення читається на фоні \`canvas\`: на іншому фоні перевір контраст пари \`ink-muted\`.

### Токени

Кольори: \`accent\`, \`glow\`, \`canvas\`, \`ink\`, \`ink-muted\`, \`surface\`, \`line\`. Радіус: \`rounded-control\`. Текст: \`text-body\`, \`text-caption\` (пояснення під вимкненою кнопкою). Відступи: \`2\`, \`3\`, \`4\`, \`6\`, \`8\`. Контраст усіх пар текст/фон перевіряється в таблиці «Пари кольорів і контраст» на сторінці Foundations/Tokens.

### Коли використовувати

- \`primary\` для єдиної головної дії на екрані («View my work»).
- \`secondary\` для додаткової дії поруч («Get in touch»).
- \`withArrow\` для дій, що ведуть далі, на інший екран чи розділ.
- Для переходу на іншу сторінку (наприклад «Get in touch» на \`/contact\`) задай \`href\`: кнопка стане справжнім посиланням (\`<a>\`) з тим самим виглядом, станами й ефектами. Для дії в самому інтерфейсі (надіслати форму, відкрити меню) \`href\` не потрібен.
- Вимкнена кнопка з \`href\` лишається \`<button>\` з \`aria-disabled\` і нікуди не веде.
- Не став \`disabled\` без пояснення: заповни \`disabledReason\`, воно видиме під кнопкою.

### Як взяти в код

\`\`\`tsx
import { Button } from "@/components/Button/Button";

<Button variant="primary" size="md" withArrow onClick={openWork}>
  View my work
</Button>

// Перехід на іншу сторінку: посилання з виглядом кнопки.
<Button variant="primary" size="lg" withArrow href="/contact">
  Get in touch
</Button>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary"] },
    size: { control: "select", options: ["md", "lg"] },
    withArrow: { control: "boolean" },
    fullWidth: { control: "boolean" },
    arrowAtEdge: { control: "boolean" },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
    href: { control: "text" },
  },
  args: {
    children: "View my work",
    variant: "primary",
    size: "lg",
    withArrow: true,
    disabled: false,
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// Як на сайті: у primary стрілка є, у secondary ("Get in touch") її немає.
// Вибір варіанта в Controls виставляє withArrow за замовчуванням, перемикач лишається вільним.
// Хуки Storybook (useArgs, useEffect) викликаються прямо в render історії.
export const Playground: Story = {
  render: function Render(args) {
    const [, updateArgs] = useArgs();
    useEffect(() => {
      updateArgs({ withArrow: args.variant !== "secondary" });
    }, [args.variant, updateArgs]);
    return <Button {...args} />;
  },
};

// Кнопка-посилання: з href рендериться як <a> (next/link), вигляд і стани ті самі.
export const AsLink: Story = {
  args: {
    children: "Get in touch",
    variant: "primary",
    withArrow: true,
    href: "/contact",
  },
  render: (args) => <Button {...args} />,
};

// Кнопка форми під час надсилання: вимкнена (aria-disabled), напис «Sending…», видимого пояснення немає.
export const Sending: Story = {
  args: {
    children: "Sending…",
    variant: "primary",
    withArrow: true,
    arrowAtEdge: true,
    fullWidth: true,
    disabled: true,
    disabledReason: "",
  },
  render: (args) => <Button {...args} />,
};
