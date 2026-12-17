import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ComponentProps } from "react";

export type WorkCardProps = Omit<ComponentProps<typeof Link>, "href" | "children" | "title"> & {
  /** Назва роботи. */
  title: string;
  /** Короткий опис: одне-два речення, обрізається після трьох рядків. */
  description: string;
  /** Куди веде картка (сторінка кейсу). */
  href: string;
  /** Обкладинка: картинка з теки `assets`, імпортована в код, або шлях до картинки з `public` (кейси з Keystatic). */
  image: StaticImageData | string;
  /** Як обкладинка лягає в рамку: `cover` заповнює її (краї можуть обрізатися), `contain` показує цілою. */
  imageFit?: "cover" | "contain";
  /** Підпис над назвою: роль і рік, через крапку. */
  meta?: string;
  /** Теги: короткі слова під описом. */
  tags?: string[];
  /** Опис обкладинки для скрінрідера. За замовчуванням порожній: обкладинка декоративна, назва поруч. */
  imageAlt?: string;
};

const card =
  "group block w-full overflow-hidden rounded-card border border-line bg-surface font-sans " +
  "transition duration-200 ease-out hover:border-ink-muted " +
  // Стани на Tailwind: наведення й натискання плавні (200 мс); контур фокусу з клавіатури з'являється одразу, відступ 2 px.
  "motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 motion-safe:active:scale-98 " +
  "outline-0 outline-offset-2 outline-accent focus-visible:outline-2";

/**
 * Картка роботи: обкладинка, назва, короткий опис. Уся картка є посиланням.
 * Докладний опис, стани й приклад: вкладка Docs у Storybook.
 */
export function WorkCard({
  title,
  description,
  href,
  image,
  imageAlt = "",
  imageFit = "cover",
  meta,
  tags,
  className,
  ...props
}: WorkCardProps) {
  return (
    <Link {...props} href={href} className={[card, className].filter(Boolean).join(" ")}>
      <div className="relative aspect-cover overflow-hidden">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className={`${imageFit === "contain" ? "object-contain" : "object-cover"} transition duration-300 ease-out motion-safe:group-hover:scale-105`}
        />
      </div>
      <div className="flex flex-col gap-2 p-6">
        {meta ? <p className="text-caption text-ink-muted">{meta}</p> : null}
        <h3 className="text-lead font-medium text-ink transition duration-200 ease-out group-hover:text-accent">
          {title}
        </h3>
        <p className="line-clamp-3 text-body text-ink-muted">{description}</p>
        {tags && tags.length > 0 ? (
          <ul className="mt-2 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-control border border-line px-3 py-2 text-caption text-ink-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </Link>
  );
}
