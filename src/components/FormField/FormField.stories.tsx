import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

const meta = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
  decorators: [
    // Поле задумане для фону canvas: показуємо його на ньому.
    (Story) => (
      <div className="w-full bg-canvas p-8">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: `
Текстове поле з підписом: ім'я, пошта, повідомлення у формі контактів. Підпис завжди над полем і зв'язаний з ним, тож скрінрідер і клік по підпису працюють.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`label\` | підпис над полем (обов'язковий) | немає |
| \`id\` | \`id\` поля, зв'язує підпис і поле | створюється автоматично |
| \`defaultValue\` | початкове значення, стан «заповнене» | порожньо |
| \`placeholder\` | підказка в порожньому полі | немає |
| \`invalid\` | стан помилки | \`false\` |
| \`errorMessage\` | текст помилки під полем | немає |
| \`disabled\` | вимкнене поле | \`false\` |
| \`disabledReason\` | видимий текст під вимкненим полем | англійською: поле недоступне |
| \`type\` | тип поля | \`text\` |
| \`multiline\` | багаторядкове поле (\`textarea\`) для довшого тексту | \`false\` |
| \`rows\` | кількість видимих рядків багаторядкового поля | \`5\` |
| \`hint\` | видима підказка під полем, зникає, коли показано помилку | немає |

Решта атрибутів \`input\` (\`name\`, \`required\`, \`autoComplete\`, \`onChange\`) передаються далі.

### Варіанти і стани

- **Default**: заливка \`surface\`, тонка межа \`line\`, текст \`ink\`, підказка \`ink-muted\`. Підпис над полем малим кеглем (\`text-caption\`) великими літерами з розрядкою, кольору \`ink-muted\`, як підписи фактів у «Про мене».
- **Hover**: межа плавно (200 мс) стає \`ink-muted\`.
- **Focus** (клавіатура й клік): контур 2 px з відступом 2 px (\`outline-offset-2\`) з'являється одразу, без плавного проявлення й без руху: \`outline-0\` у спокої, \`focus-visible:outline-2\` на фокусі, колір сталий (\`outline-accent\`, у стані помилки \`outline-danger\`). Властивості outline не входять у \`transition\`. Межа при цьому плавно стає \`accent\`.
- **Натискання**: межа плавно (200 мс) стає \`accent\`.
- **Заповнене**: введене значення кольору \`ink\` замість підказки \`ink-muted\`. У Storybook перемикається полем \`defaultValue\` в Controls.
- **Помилка** (\`invalid\`): межа \`danger\`, під полем іконка помилки ліворуч від тексту й текст \`danger\`. Поле має \`aria-invalid\`, а \`aria-describedby\` вказує на текст помилки. Наведення межу не змінює.
- **Disabled**: заливка \`canvas\`, текст \`ink-muted\`, межа \`line\`. Поле лишається у фокусі (\`aria-disabled\`, а не атрибут \`disabled\`), значення змінити не можна. Під полем видиме пояснення, зв'язане через \`aria-describedby\`.

### Токени

Кольори: \`surface\`, \`ink\`, \`ink-muted\`, \`accent\`, \`danger\`, \`canvas\`, \`line\`. Радіус: \`rounded-control\`. Текст: \`text-body\` (поле), \`text-caption\` (підпис, помилка, пояснення). Відступи: \`2\`, \`3\`, \`4\`. Контраст усіх пар перевіряється в таблиці «Пари кольорів і контраст» на сторінці Foundations/Tokens: \`ink\` на \`surface\` 13,70:1, межа \`line\` тонка й м'яка (контраст до фону нижчий за 3:1, межу підсилює hover \`ink-muted\`),\`danger\` на \`canvas\` 5,31:1, \`danger\` на \`surface\` 4,77:1.

### Коли використовувати

- Для короткого тексту в формі: ім'я, пошта, тема.
- Помилку показуй тільки з текстом: \`invalid\` без \`errorMessage\` лишає лише межу, а колір сам по собі не пояснює, що не так.
- \`disabled\` ставь із поясненням у \`disabledReason\`.
- Для довгого тексту (повідомлення) став \`multiline\`: ті самі стани й токени, висоту можна змінювати за вертикаллю.
- \`hint\` показуй, коли користувачу потрібна підказка (ліміт символів): вона видима весь час, поки немає помилки, а при помилці її замінює текст помилки.
- Не використовуй для вибору зі списку.

### Як взяти в код

\`\`\`tsx
import { FormField } from "@/components/FormField/FormField";

<FormField
  label="Email"
  name="email"
  type="email"
  placeholder="name@example.com"
  invalid={hasError}
  errorMessage="Enter a valid email address."
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    defaultValue: { control: "text" },
    invalid: { control: "boolean" },
    errorMessage: { control: "text" },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
    multiline: { control: "boolean" },
    rows: { control: "number" },
    hint: { control: "text" },
  },
  args: {
    label: "Email",
    placeholder: "name@example.com",
    defaultValue: "",
    invalid: false,
    errorMessage: "Enter a valid email address.",
    disabled: false,
  },
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

// key заставляє поле перемальовуватись, коли в Controls змінюють defaultValue.
export const Playground: Story = {
  render: (args) => <FormField key={String(args.defaultValue)} {...args} />,
};

// Поле зі станом помилки: межа danger, текст помилки (aria-live) під полем.
export const Invalid: Story = {
  args: { label: "Email", invalid: true, errorMessage: "Enter a valid email", defaultValue: "name@" },
  render: (args) => <FormField key={String(args.defaultValue)} {...args} />,
};

// Багаторядкове поле з помилкою: підказка зникає, її замінює текст помилки.
export const MultilineInvalid: Story = {
  args: {
    label: "Message",
    placeholder: "Tell me about the role or project",
    multiline: true,
    hint: "Up to 1000 characters",
    invalid: true,
    errorMessage: "Write a message",
  },
  render: (args) => <FormField key={String(args.defaultValue)} {...args} />,
};

// Багаторядкове поле з підказкою: так працює «Message» у формі контактів.
export const Multiline: Story = {
  args: {
    label: "Message",
    placeholder: "Tell me about the role or project",
    multiline: true,
    hint: "Up to 1000 characters",
    errorMessage: "Write a message",
  },
  render: (args) => <FormField key={String(args.defaultValue)} {...args} />,
};
