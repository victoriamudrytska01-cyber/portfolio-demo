"use client";

import { Fragment, type ReactNode } from "react";
import { useLanguage } from "@/content/useLanguage";

/** Текст кейсу обраною мовою. Обидві версії приходять із сервера; без української лишається англійська. */
export function CaseLanguage({ en, uk }: { en: ReactNode; uk: ReactNode }) {
  const [language] = useLanguage();
  const shown = language === "UA" ? "UA" : "EN";
  return (
    <Fragment key={shown}>
      <div lang={shown === "UA" ? "uk" : "en"}>{shown === "UA" ? uk : en}</div>
    </Fragment>
  );
}
