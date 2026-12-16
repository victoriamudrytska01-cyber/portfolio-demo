import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Для другого dev-сервера поруч зі старим: NEXT_DIST_DIR=.next-3100 next dev -p 3100 (власна тека, власне блокування).
  distDir: process.env.NEXT_DIST_DIR ?? ".next",
  // Слеш у кінці адреси лишається: без нього /storybook/ перенаправляється на /storybook, і Storybook не знаходить свої файли.
  trailingSlash: true,
  // Next не віддає index.html для теки в public, тож адресу /storybook/ переписуємо на файл Storybook.
  async rewrites() {
    return [
      { source: "/storybook", destination: "/storybook/index.html" },
      { source: "/storybook/", destination: "/storybook/index.html" },
    ];
  },
  // Адмінка Keystatic у GitHub-режимі повертає з GitHub на 127.0.0.1, тож dev-сервер має це дозволяти.
  allowedDevOrigins: ["127.0.0.1"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
