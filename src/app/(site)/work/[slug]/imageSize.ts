import { readFileSync } from "node:fs";
import { join } from "node:path";
import { imageSize } from "image-size";

/**
 * Розміри картинки з `public` за її публічним шляхом (`/images/work/<slug>/cover.webp`, може бути
 * з `%20`). Потрібні для next/image без обрізання: пропорції беруться з самого файлу.
 * Якщо файл не прочитався, повертає null.
 */
export function publicImageSize(src: string): { width: number; height: number } | null {
  try {
    const file = join(process.cwd(), "public", decodeURIComponent(src));
    const { width, height } = imageSize(readFileSync(file));
    return width && height ? { width, height } : null;
  } catch {
    return null;
  }
}
