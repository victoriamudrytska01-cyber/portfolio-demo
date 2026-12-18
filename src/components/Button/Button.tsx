import Link from "next/link";
import { useId, type ComponentProps, type MouseEvent, type MouseEventHandler } from "react";
import "./Button.css";

export type ButtonProps = Omit<ComponentProps<"button">, "disabled"> & {
  /** Вигляд кнопки: `primary` (головна дія) або `secondary` (додаткова). */
  variant?: "primary" | "secondary";
  /** Розмір кнопки: `md` або `lg`. */
  size?: "md" | "lg";
  /** Стрілка, що з'являється при наведенні й фокусі. Місце під неї зарезервоване завжди. */
  withArrow?: boolean;
  /** Вимкнена кнопка: лишається у фокусі, але не спрацьовує. Позначається через `aria-disabled`. */
  disabled?: boolean;
  /** Видимий текст-пояснення під вимкненою кнопкою. Пов'язаний з кнопкою через `aria-describedby`, тож його озвучує й скрінрідер. */
  disabledReason?: string;
  /** Кнопка на всю ширину контейнера (форми, вузькі екрани). */
  fullWidth?: boolean;
  /** Стрілка завжди видима біля правого краю кнопки, напис по центру; при наведенні стрілка зсувається вправо. Разом із `withArrow`. */
  arrowAtEdge?: boolean;
  /** Адреса переходу: кнопка стає посиланням (`next/link`), а не `<button>`. Для внутрішніх переходів між сторінками. Вимкнена кнопка завжди лишається `<button>` і не веде нікуди. */
  href?: string;
};

const base =
  "btn-fx group inline-flex items-center justify-center whitespace-nowrap rounded-control border font-sans transition duration-200 ease-out " +
  // Стани на Tailwind: наведення й натискання плавні (200 мс), підйом і стиснення лише коли рух дозволений (motion-safe); контур фокусу з клавіатури з'являється одразу (без transition для outline), відступ завжди 2 px.
  "outline-0 outline-offset-2 focus-visible:outline-2 " +
  "motion-safe:not-aria-disabled:hover:-translate-y-px motion-safe:not-aria-disabled:active:translate-y-0 motion-safe:not-aria-disabled:active:scale-95 " +
  "aria-disabled:cursor-not-allowed aria-disabled:border-line aria-disabled:bg-canvas aria-disabled:text-ink-muted";

const variants = {
  // Контур фокусу кольору фону, на якому стоїть кнопка: primary на canvas, secondary на світлому (accent).
  primary: "btn-fx--primary border-accent bg-accent font-medium text-canvas outline-accent",
  secondary: "btn-fx--secondary border-canvas bg-canvas font-normal text-ink outline-canvas",
} as const;

const sizes = {
  md: "btn-fx--md px-8 py-3 text-body md:text-small",
  lg: "btn-fx--lg px-8 py-3 text-body md:text-small",
} as const;

/**
 * Кнопка дизайн-системи. Докладний опис, варіанти й приклад: вкладка Docs у Storybook.
 */
export function Button({
  variant = "primary",
  size = "md",
  withArrow = false,
  disabled = false,
  disabledReason = "This action is currently unavailable.",
  fullWidth = false,
  arrowAtEdge = false,
  href,
  className,
  children,
  onClick,
  onMouseMove,
  type = "button",
  ...props
}: ButtonProps) {
  const reasonId = useId();

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  // Світло за курсором: кладемо позицію миші в --mx і --my (їх читає Button.css).
  const moveLight = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };
  const handleMouseMove = (event: MouseEvent<HTMLButtonElement>) => {
    if (!disabled) moveLight(event);
    onMouseMove?.(event);
  };

  const edge = withArrow && arrowAtEdge;
  const arrow = (
    <svg
      aria-hidden="true"
      viewBox="0 0 22 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="btn-fx__arrow"
    >
      <path d="M1 6h19M15 1.5 20 6l-5 4.5" />
    </svg>
  );

  const classes = [base, variants[variant], sizes[size], edge && "btn-fx--edge", className]
    .filter(Boolean)
    .join(" ");
  const content = (
    <>
      {/* Стрілка стоїть всередині мітки й не займає місця: у спокої текст по центру. */}
      <span className={withArrow && !edge ? "btn-fx__label btn-fx__label--arrow" : "btn-fx__label"}>
        {children}
        {withArrow && !edge && arrow}
      </span>
      {/* Біля краю: стрілка поза міткою, прив'язана до правого краю кнопки. */}
      {withArrow && edge && arrow}
    </>
  );
  const wrapperClass = fullWidth
    ? "flex w-full flex-col items-stretch gap-2"
    : "inline-flex flex-col items-start gap-2";

  // З href кнопка стає справжнім посиланням (Link), без <a> усередині <button>.
  if (href && !disabled) {
    return (
      <div className={wrapperClass}>
        <Link
          href={href}
          id={props.id}
          aria-label={props["aria-label"]}
          onClick={onClick as unknown as MouseEventHandler<HTMLAnchorElement> | undefined}
          onMouseMove={moveLight}
          className={`${classes} no-underline`}
        >
          {content}
        </Link>
      </div>
    );
  }

  return (
    <div className={wrapperClass}>
      <button
        {...props}
        type={type}
        aria-disabled={disabled || undefined}
        aria-describedby={disabled && disabledReason ? reasonId : props["aria-describedby"]}
        onClick={handleClick}
        onMouseMove={handleMouseMove}
        className={classes}
      >
        {content}
      </button>
      {disabled && disabledReason && (
        <span id={reasonId} className="font-sans text-caption text-ink-muted">
          {disabledReason}
        </span>
      )}
    </div>
  );
}
