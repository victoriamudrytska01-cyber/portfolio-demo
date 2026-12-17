import { Fragment } from "react";

/**
 * Розбиває рядок на слова для появи заголовка по словах (`useIntro`, `useScrollReveal`). Слова
 * розмічаються одразу на сервері, тож розкладка та сама, що й без розбиття (CLS 0), а читачі з
 * екрана чують звичайний текст: пробіли між словами лишаються (також на краях рядка, якщо
 * заголовок складений із кількох шматків). Вигляд слова (`display: inline-block`) задає
 * `globals.css`, а не клас Tailwind: у темі є токен `--spacing-block`, тож клас `inline-block`
 * стає `inline-size: 4rem` і стискає слово.
 */
export function SplitWords({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/(\s+)/)
        .filter(Boolean)
        .map((part, i) => (
          <Fragment key={i}>{/^\s+$/.test(part) ? part : <span data-intro-word>{part}</span>}</Fragment>
        ))}
    </>
  );
}
