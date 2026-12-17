import { Fragment } from "react";

/**
 * Розбиває рядок на слова для появи заголовка по словах (`useIntro`). Слова розмічаються одразу
 * на сервері, тож розкладка та сама, що й без розбиття (CLS 0), а читачі з екрана чують звичайний
 * текст: між словами лишається пробіл. Вигляд слова (`display: inline-block`) задає `globals.css`, а не клас
 * Tailwind: у темі є токен `--spacing-block`, тож клас `inline-block` стає `inline-size: 4rem` і стискає слово.
 */
export function SplitWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span data-intro-word>{word}</span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}
