import { NextResponse, type NextRequest } from "next/server";

/**
 * У next.config.ts стоїть `skipTrailingSlashRedirect`, бо Keystatic сам розбирає адресу і з «setup/» робить
 * два сегменти (/keystatic/setup/ тоді показує «Not found»). Тому тут слеш керується вручну:
 * - адмінка (/keystatic/...): слеш у кінці прибираємо (окрім самого /keystatic/);
 * - решта сайту: повертаємо звичну поведінку `trailingSlash: true`, адреса без слеша йде на адресу зі слешем.
 */
export function proxy(request: NextRequest) {
  // Беремо шлях із request.url: nextUrl.pathname слеш у кінці може прибирати.
  const url = new URL(request.url);
  const { pathname } = url;
  const last = pathname.split("/").pop() ?? "";

  if (pathname.startsWith("/keystatic/") && pathname !== "/keystatic/") {
    url.pathname = pathname.replace(/\/+$/, "");
    if (url.pathname !== pathname) return NextResponse.redirect(url, 308);
    return NextResponse.next();
  }

  if (pathname.endsWith("/") || last.includes(".")) return NextResponse.next();
  url.pathname = `${pathname}/`;
  return NextResponse.redirect(url, 308);
}

export const config = {
  // API, службові теки й Storybook пропускаються; /keystatic обробляється тут.
  matcher: ["/((?!api|_next|storybook).+)"],
};
