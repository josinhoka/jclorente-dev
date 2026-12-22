"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getDictionary } from "@/data/ui";
import { localePath, type Lang } from "@/lib/i18n";

interface Props {
  /** Origen del enlace (cv, jc, linkedin): la visita queda registrada en Vercel Analytics con esta ruta. */
  source: string;
  lang: Lang;
}

export default function RedirectPage({ source, lang }: Props) {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => router.push(localePath(lang, "/")), 500);
    return () => clearTimeout(timer);
  }, [router, lang]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center text-muted">
      {getDictionary(lang).redirect.from}&nbsp;<strong>{source}</strong>…
    </div>
  );
}
