import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryCarousel from "@/components/projects/CategoryCarousel";
import PageTitle from "@/components/ui/PageTitle";
import { PROJECT_CATEGORIES } from "@/data/projectCategories";
import { getProjects } from "@/data/projects";
import { getDictionary } from "@/data/ui";
import { hasLang, localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import type { ProjectCategory } from "@/types/project";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLang(lang)) return {};
  const t = getDictionary(lang).projects;
  return pageMetadata(lang, "/projects", { title: t.title, description: t.intro });
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  if (!hasLang(lang)) notFound();

  const t = getDictionary(lang).projects;
  const projects = getProjects(lang);
  const hrefs = Object.fromEntries(projects.map((p) => [p.slug, localePath(lang, `/projects/${p.slug}`)]));

  return (
    <main className="w-full min-w-0 max-w-5xl mx-auto py-12">
      <div className="mb-16">
        <PageTitle title={t.title} />

        <div className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
          {t.badge}
        </div>
        <p className="mt-6 text-muted max-w-2xl text-base md:text-lg leading-relaxed">{t.intro}</p>
      </div>

      <div className="space-y-16">
        {(Object.keys(PROJECT_CATEGORIES) as ProjectCategory[]).map((category) => {
          // Destacados primero; dentro de cada grupo se mantiene el orden de getProjects (año y orden del array)
          const inCategory = projects.filter((p) => p.category === category);
          const categoryProjects = [...inCategory.filter((p) => p.featured), ...inCategory.filter((p) => !p.featured)];
          if (categoryProjects.length === 0) return null;

          return (
            <CategoryCarousel
              key={category}
              title={PROJECT_CATEGORIES[category][lang]}
              projects={categoryProjects}
              hrefs={hrefs}
              labels={{ left: t.scrollLeft, right: t.scrollRight }}
            />
          );
        })}
      </div>
    </main>
  );
}
