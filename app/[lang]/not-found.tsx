"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDictionary } from "@/data/ui";
import { localePath, type Lang } from "@/lib/i18n";

// not-found no recibe params: el idioma sale de la dirección (/en/… en inglés, el resto en español).
export default function NotFound() {
  const pathname = usePathname() || "/";
  const lang: Lang = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "es";
  const t = getDictionary(lang).notFound;

  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
      <p className="text-accent uppercase tracking-widest">404</p>

      <h1 className="mt-6 text-5xl font-bold text-fg">{t.title}</h1>

      <p className="mt-6 text-muted max-w-lg">{t.text}</p>

      <Link
        href={localePath(lang, "/")}
        className="mt-10 px-6 py-3 rounded-lg bg-accent text-bg font-medium hover:opacity-90 hover:text-bg transition"
      >
        {t.back}
      </Link>
    </main>
  );
}
