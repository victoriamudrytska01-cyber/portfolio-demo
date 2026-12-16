import type { ReactNode } from "react";

/**
 * Окремий кореневий layout адмінки Keystatic: на весь екран, без шапки, футера, шрифтів і
 * глобальних стилів сайту. Сайт має свій кореневий layout у `(site)/layout.tsx`.
 */
export default function KeystaticRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
