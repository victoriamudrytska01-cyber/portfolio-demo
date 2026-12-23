import type { Language } from "@/content/home";

/** Українські поля кейсу: лише заповнені, тож порожнє лишає англійський текст. */
export type UkFields = Partial<{
  subtitle: string;
  role: string;
  tags: string[];
  shortDescription: string;
  coverAlt: string;
}>;

type UkEntry = {
  subtitleUk: string;
  roleUk: string;
  tagsUk: readonly string[];
  shortDescriptionUk: string;
  coverAltUk: string;
};

/** Заповнені українські поля запису Keystatic. */
export function ukFields(entry: UkEntry): UkFields {
  const uk: UkFields = {};
  if (entry.subtitleUk.trim()) uk.subtitle = entry.subtitleUk;
  if (entry.roleUk.trim()) uk.role = entry.roleUk;
  const tags = entry.tagsUk.filter((tag) => tag.trim());
  if (tags.length > 0) uk.tags = tags;
  if (entry.shortDescriptionUk.trim()) uk.shortDescription = entry.shortDescriptionUk;
  if (entry.coverAltUk.trim()) uk.coverAlt = entry.coverAltUk;
  return uk;
}

/** Кейс для обраної мови. */
export function localize<T extends { uk: UkFields }>(item: T, language: Language): T {
  return language === "UA" ? { ...item, ...item.uk } : item;
}
