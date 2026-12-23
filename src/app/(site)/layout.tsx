import type { Metadata } from "next";
import { fontVariables } from "../fonts";
import "../globals.css";
import { SiteShell } from "../SiteShell";
import { shareImage } from "./shareImage";

// Адреса сайту: від неї Next робить абсолютні URL для og:image та інших відносних адрес у metadata.
const siteUrl = "https://portfolio-demo-ten-indol.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Victoria Mudrytska — UX/UI Designer",
  description: "I design mobile apps and websites where the path is easy to follow.",
  openGraph: { images: [shareImage] },
  twitter: { card: "summary_large_image", images: [shareImage] },
};

/**
 * Виконується до першого кадру: позначає обрану українську мову (`html[data-lang="UA"]`). Сервер малює
 * англійський текст, тож за цією позначкою він не показується раніше, ніж заміниться українським.
 */
const markLanguage = 'try{if(localStorage.getItem("lang")==="UA")document.documentElement.dataset.lang="UA"}catch(e){}';

/**
 * Сервер завжди малює lang="en" (мова з localStorage серверу невідома, а HomeScreen після
 * гідратації виставляє document.documentElement.lang із вибраної мови). Тому атрибути самого
 * `<html>` (lang, className зі шрифтами) свідомо можуть відрізнятися від серверних під час
 * повторної гідратації (HMR, відновлення після помилки): suppressHydrationWarning діє лише на цей
 * елемент, на дочірні вузли не поширюється, тож справжні розбіжності в розмітці лишаються видимими.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: markLanguage }} />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
