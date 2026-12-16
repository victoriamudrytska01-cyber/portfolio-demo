import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../../keystatic.config";

// У GitHub-режимі makeRouteHandler одразу вимагає KEYSTATIC_GITHUB_CLIENT_ID, KEYSTATIC_GITHUB_CLIENT_SECRET
// і KEYSTATIC_SECRET і кидає помилку, якщо їх немає, а це ламає збірку. Тож обробник створюємо
// під час першого запиту, а не під час імпорту: збірка проходить і без змінних.
let handler: ReturnType<typeof makeRouteHandler> | undefined;

function getHandler() {
  handler ??= makeRouteHandler({ config });
  return handler;
}

export const GET: ReturnType<typeof makeRouteHandler>["GET"] = (...args) => getHandler().GET(...args);
export const POST: ReturnType<typeof makeRouteHandler>["POST"] = (...args) => getHandler().POST(...args);
