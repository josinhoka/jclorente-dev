import Link from "next/link";
import ProjectCard from "@/components/projects/ProjectCard";
import SectionTitle from "@/components/ui/SectionTitle";
import { getProjects } from "@/data/projects";
import { getDictionary } from "@/data/ui";
import { localePath, type Lang } from "@/lib/i18n";

export default function SelectedProjects({ lang }: { lang: Lang }) {
  const t = getDictionary(lang).home;
  // Como mucho 4 destacados, para que el inicio no crezca sin fin
  const featured = getProjects(lang).filter((p) => p.featured).slice(0, 4);

  if (featured.length === 0) return null;

  return (
    <section className="py-10 md:py-16 animate-fade-in">
      <SectionTitle title={t.selectedProjects} />

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {featured.map((project) => (
          <Link
            key={project.slug}
            href={localePath(lang, `/projects/${project.slug}`)}
            className="group block no-underline text-inherit transition-all duration-300 hover:-translate-y-1"
          >
            <ProjectCard project={project} />
          </Link>
        ))}
      </div>

      <div className="mt-10 flex justify-end">
        <Link
          href={localePath(lang, "/projects")}
          className="text-sm font-medium text-muted hover:text-accent transition-colors duration-200 flex items-center gap-2"
        >
          {t.viewAll} <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </section>
  );
}
