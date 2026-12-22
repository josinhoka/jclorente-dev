import Link from "next/link";
import { AI_SECTION_ID } from "@/components/sections/AIWorkflowSection";
import { profile } from "@/data/profile";
import { getDictionary } from "@/data/ui";
import { localePath, type Lang } from "@/lib/i18n";

export default function HeroSection({ lang }: { lang: Lang }) {
  const t = getDictionary(lang).home;

  return (
    <section className="pt-10 pb-16 md:pt-16 md:pb-24 max-w-4xl">
      {/* Nombre con un degradado suave del color de los títulos al gris */}
      <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight text-balance pb-1 text-transparent bg-clip-text bg-gradient-to-r from-fg to-subtle">
        {profile.name}
      </h1>

      <p className="mt-6 text-2xl md:text-3xl text-fg-2 font-medium tracking-tight">
        {profile.headline[lang]}
      </p>

      <p className="mt-3 text-base md:text-lg text-subtle">{profile.degree[lang]}</p>

      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        {profile.description[lang]}
      </p>

      <p className="mt-4 font-mono text-sm text-subtle">{profile.tagline}</p>

      <div className="mt-12 flex flex-col sm:flex-row gap-4">
        <Link
          href={localePath(lang, "/projects")}
          className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-fg text-bg font-medium hover:bg-fg-2 hover:text-bg transition-colors duration-200"
        >
          {t.viewProjects}
        </Link>

        <a
          href={`#${AI_SECTION_ID}`}
          className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-line-2 text-body hover:bg-surface-2/50 transition-all duration-200"
        >
          {t.howIWork}
        </a>
      </div>
    </section>
  );
}
