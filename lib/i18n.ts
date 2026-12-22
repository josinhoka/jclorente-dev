// Idiomas del portfolio. El español va sin prefijo (/proyectos se sirve como /projects) y el inglés con /en.
// proxy.ts reescribe las rutas sin prefijo a /es/… para que app/[lang] reciba siempre el idioma.

export const locales = ["es", "en"] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = "es";

/** Texto en los dos idiomas. */
export type L<T = string> = Record<Lang, T>;

export function hasLang(value: string): value is Lang {
  return (locales as readonly string[]).includes(value);
}

/** Ruta pública de `path` (que empieza por /) en el idioma dado. */
export function localePath(lang: Lang, path: string): string {
  if (lang === defaultLang) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

/** Quita el prefijo de idioma de una ruta pública: /en/projects → /projects. */
export function stripLang(pathname: string): string {
  for (const lang of locales) {
    if (pathname === `/${lang}`) return "/";
    if (pathname.startsWith(`/${lang}/`)) return pathname.slice(lang.length + 1);
  }
  return pathname;
}

export const ogLocale: L = { es: "es_ES", en: "en_US" };
