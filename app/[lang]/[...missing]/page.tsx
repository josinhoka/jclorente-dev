import { notFound } from "next/navigation";

// Cualquier ruta que no exista dentro de un idioma muestra la página 404 de ese idioma (not-found.tsx).
export default function Missing() {
  notFound();
}
