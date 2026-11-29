import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware((context, next) => {
  if (context.url.pathname.endsWith(".html")) {
    const url = new URL(context.url);
    url.pathname = url.pathname.replace(/\.html$/, "");

    return context.redirect(url.pathname, 301);
  }

  return next();
});
