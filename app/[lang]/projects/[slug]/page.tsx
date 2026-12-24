import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ButtonLink from "@/components/ui/ButtonLink";
import PageTitle from "@/components/ui/PageTitle";
import ProjectOverview from "@/components/projects/detail/ProjectOverview";
import ProjectFeatures from "@/components/projects/detail/ProjectFeatures";
import ProjectArchitecture from "@/components/projects/detail/ProjectArchitecture";
import ProjectGallery from "@/components/projects/detail/ProjectGallery";
import ProjectVideo from "@/components/projects/detail/ProjectVideo";
import ProjectVideos from "@/components/projects/detail/ProjectVideos";
import ProjectPrompts from "@/components/projects/detail/ProjectPrompts";
import ProjectSections from "@/components/projects/detail/ProjectSections";
import SevenRingsDiagram from "@/components/projects/diagrams/SevenRingsDiagram";
import ProjectTechStack from "@/components/projects/detail/ProjectTechStack";
import { getProject, getProjects } from "@/data/projects";
import { getDictionary } from "@/data/ui";
import { hasLang, localePath, locales } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => getProjects(lang).map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLang(lang)) return {};
  const project = getProject(slug, lang);
  if (!project) return {};
  return pageMetadata(lang, `/projects/${slug}`, { title: project.title, description: project.description });
}

export default async function ProjectDetailPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLang(lang)) notFound();

  const project = getProject(slug, lang);
  if (!project) notFound();

  const t = getDictionary(lang).project;
  const tp = getDictionary(lang).projects;

  return (
    <main className="w-full min-w-0 max-w-4xl mx-auto py-12">
      <Link
        href={localePath(lang, "/projects")}
        className="group inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-accent transition-colors mb-12"
      >
        <span className="transform transition-transform group-hover:-translate-x-1">←</span>
        {t.back}
      </Link>

      <header className="mb-16 border-b border-line pb-10">
        <PageTitle title={project.title} badge={project.featured ? t.featured : undefined} />

        <div className="mt-2 flex flex-wrap items-center gap-3">
          <span className="font-mono text-sm text-muted bg-surface-2/50 border border-line-2/50 px-2.5 py-1 rounded-md">
            {project.year}
          </span>
          {project.status && <span className="text-sm text-muted">{project.status}</span>}
        </div>
      </header>

      <div className="space-y-20">
        <ProjectOverview title={t.overview} description={project.description} />

        {project.sections && <ProjectSections sections={project.sections} />}

        {project.diagram === "7rings" && <SevenRingsDiagram lang={lang} />}

        {project.features && <ProjectFeatures title={t.features} features={project.features} />}

        {project.architecture && <ProjectArchitecture title={t.architecture} architecture={project.architecture} />}

        {project.prompts && (
          <ProjectPrompts
            title={t.prompts}
            intro={project.prompts.intro}
            branchLabel={t.branch}
            prompts={project.prompts.items}
          />
        )}

        {project.videos && (
          <ProjectVideos title={t.videos} alt={project.title} videos={project.videos} firstWide />
        )}

        {project.video && (
          <ProjectVideo title={t.video} alt={`${project.title} · ${t.video}`} {...project.video} />
        )}

        {project.images && (
          <ProjectGallery
            sectionTitle={t.gallery}
            labels={{ left: tp.scrollLeft, right: tp.scrollRight, enlarge: tp.enlarge, close: tp.close }}
            title={project.title}
            images={project.images}
            captions={project.captions}
            imagesDark={project.imagesDark}
            shape={project.imageShape}
          />
        )}

        {project.galleries?.map((g) => (
          <ProjectGallery
            key={g.title}
            sectionTitle={g.title}
            labels={{ left: tp.scrollLeft, right: tp.scrollRight, enlarge: tp.enlarge, close: tp.close }}
            title={project.title}
            images={g.images}
            captions={g.captions}
            shape={g.shape}
          />
        ))}

        <ProjectTechStack title={t.techStack} technologies={project.technologies} />
      </div>

      <footer className="mt-20 pt-10 border-t border-line">
        {project.github &&
          (project.private ? (
            <div className="inline-flex flex-col items-start gap-1 p-4 rounded-lg bg-surface/60 border border-line">
              <span className="text-body font-medium flex items-center gap-2">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                {t.privateRepo}
              </span>
              <span className="text-subtle text-sm">{project.privateNote ?? t.privateRepoNote}</span>
            </div>
          ) : (
            <ButtonLink href={project.github} target="_blank" rel="noopener noreferrer">
              {t.viewOnGithub}
            </ButtonLink>
          ))}
      </footer>
    </main>
  );
}
