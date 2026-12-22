import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ExperienceCard from "@/components/experience/ExperienceCard";
import PageTitle from "@/components/ui/PageTitle";
import { getOperationsExperience, getSoftwareExperience } from "@/data/experience";
import { getDictionary } from "@/data/ui";
import { hasLang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import type { Experience } from "@/types/experience";

export async function generateMetadata({ params }: PageProps<"/[lang]/experience">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLang(lang)) return {};
  const t = getDictionary(lang).experience;
  return pageMetadata(lang, "/experience", { title: t.title, description: t.intro });
}

function Timeline({ title, items, presentLabel }: { title: string; items: Experience[]; presentLabel: string }) {
  return (
    <section className="mt-12 animate-fade-in">
      <div className="flex items-center gap-4 mb-8">
        <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-fg-2 whitespace-nowrap">{title}</h2>
        <div className="h-px w-full bg-gradient-to-r from-line-2 to-transparent" />
      </div>

      {/* Línea del tiempo: la línea vertical es el borde izquierdo y cada tarjeta lleva su punto */}
      <div className="relative border-l border-line-2/50 ml-3 md:ml-4 space-y-8">
        {items.map((experience) => (
          <div key={experience.company} className="relative pl-8 md:pl-10 group">
            <div className="absolute w-3 h-3 bg-bg border-2 border-subtle rounded-full -left-[6.5px] top-8 transition-colors duration-300 group-hover:border-accent group-hover:bg-accent/20" />
            <ExperienceCard experience={experience} presentLabel={presentLabel} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default async function ExperiencePage({ params }: PageProps<"/[lang]/experience">) {
  const { lang } = await params;
  if (!hasLang(lang)) notFound();

  const t = getDictionary(lang).experience;

  return (
    <main className="max-w-5xl mx-auto px-6 py-12 md:px-8">
      <div className="mb-16 md:mb-20 pt-4 md:pt-8">
        <PageTitle title={t.title} />

        <div className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
          {t.badge}
        </div>

        <p className="mt-6 text-muted max-w-2xl text-base md:text-lg leading-relaxed">{t.intro}</p>
      </div>

      <Timeline title={t.software} items={getSoftwareExperience(lang)} presentLabel={t.present} />

      <div className="mt-20">
        <Timeline title={t.operations} items={getOperationsExperience(lang)} presentLabel={t.present} />
      </div>
    </main>
  );
}
