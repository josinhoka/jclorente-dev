import type { Dictionary } from "@/data/ui";

/** Enlaces del menú principal (rutas sin prefijo de idioma). */
export function navLinks(dict: Dictionary) {
  return [
    { href: "/projects", label: dict.nav.projects },
    { href: "/experience", label: dict.nav.experience },
    { href: "/about", label: dict.nav.about },
    { href: "/contact", label: dict.nav.contact },
  ];
}
