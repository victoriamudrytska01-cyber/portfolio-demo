import { createReader } from "@keystatic/core/reader";
import { cacheLife } from "next/cache";
import keystaticConfig from "../../../../keystatic.config";
import { publicImageSize } from "./[slug]/imageSize";
import { ukFields } from "./localize";
import type { WorkCase } from "./WorkScreen";

/**
 * Опубліковані кейси (draft = false) з файлів Keystatic, за зростанням `order`.
 * `"use cache"`: з `cacheComponents` читання файлів має бути закешоване, тож список фіксується під
 * час збірки (так він потрапляє на Vercel разом із сайтом). У dev зміни з адмінки підхоплюються
 * після оновлення кешу (перезапуск dev-сервера). Спільне для /work і блоку «Other work» на кейсі.
 */
export async function getCases(): Promise<WorkCase[]> {
  "use cache";
  // Без ревалідації: список фіксується збіркою, а не перечитується з файлів на сервері.
  cacheLife("max");
  const reader = createReader(process.cwd(), keystaticConfig);
  const all = await reader.collections.work.all();
  return all
    .filter(({ entry }) => !entry.draft && entry.cover)
    .sort((a, b) => a.entry.order - b.entry.order)
    .map(({ slug, entry }) => ({
      slug,
      name: entry.name,
      role: entry.role,
      year: entry.year,
      tags: [...entry.tags],
      shortDescription: entry.shortDescription,
      cover: entry.cover as string,
      coverAlt: entry.coverAlt,
      uk: ukFields(entry),
      coverSize: publicImageSize(entry.cover as string),
    }));
}
