/**
 * Значення токена @theme (наприклад `--spacing-6`) для зсувів в анімаціях, щоб числа не жили в коді.
 * Без токена повертає 0 (зсуву немає). Викликати лише в браузері.
 */
export const token = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim() || 0;

/** Токен у rem, помножений на `times` (для великих зсувів: `--spacing-8` × 3). */
export const tokenTimes = (name: string, times: number) => {
  const raw = String(token(name));
  const n = parseFloat(raw);
  return Number.isFinite(n) ? `${n * times}${raw.replace(/^[\d.]+/, "")}` : 0;
};
