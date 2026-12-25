import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "en", "bn"],
  defaultLocale: "fr",
  alternateLinks: false, // each page lists its own languages, see lib/seo.ts
});

export type Locale = (typeof routing.locales)[number];
