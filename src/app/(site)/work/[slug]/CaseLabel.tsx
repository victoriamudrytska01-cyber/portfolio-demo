"use client";

import { useLanguage } from "@/content/useLanguage";
import { workCase } from "@/content/work";

/** Службовий підпис у тексті кейсу («User flow», «Wireframes»); CaseBody серверний, тож мову бере тут. */
export function CaseLabel({ name, className }: { name: "userFlow" | "wireframes"; className?: string }) {
  const [language] = useLanguage();
  return <p className={className}>{workCase[language][name]}</p>;
}
