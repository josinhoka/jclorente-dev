import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { getDictionary } from "@/data/ui";
import { locales, localePath, ogLocale, type Lang } from "@/lib/i18n";

/**
 * Metadatos de una página en un idioma: título, descripción, Open Graph y enlaces a la otra versión
 * (hreflang). `path` es la ruta sin prefijo de idioma, p. ej. "/projects".
 */
export function pageMetadata(
  lang: Lang,
  path: string,
  { title, description }: { title?: string; description?: string } = {},
): Metadata {
  const dict = getDictionary(lang);
  const desc = description ?? profile.description[lang];
  const ogTitle = title ? dict.meta.titleTemplate.replace("%s", title) : dict.meta.siteTitle;

  return {
    ...(title ? { title } : {}),
    description: desc,
    alternates: {
      canonical: localePath(lang, path),
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, localePath(l, path)])),
        "x-default": localePath("es", path),
      },
    },
    openGraph: {
      title: ogTitle,
      description: desc,
      url: localePath(lang, path),
      siteName: "jclorente.dev",
      locale: ogLocale[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
      type: "website",
      images: [{ url: "/og/cover.png", width: 1200, height: 630 }],
    },
  };
}
