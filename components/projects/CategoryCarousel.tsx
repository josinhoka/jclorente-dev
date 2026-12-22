"use client";

import { useRef } from "react";
import Link from "next/link";
import ProjectCard from "@/components/projects/ProjectCard";
import type { Project } from "@/types/project";

interface CategoryCarouselProps {
  title: string;
  projects: Project[];
  /** Ruta de cada proyecto ya con el prefijo de idioma. */
  hrefs: Record<string, string>;
  labels: { left: string; right: string };
}

const arrowClass =
  "absolute top-1/2 -translate-y-1/2 z-20 p-2 bg-bg border border-line-2 rounded-full text-body hover:text-accent hover:border-accent hover:bg-surface-2 transition-all shadow-lg opacity-0 md:group-hover/carousel:opacity-100 focus-visible:opacity-100 hidden md:flex items-center justify-center";

export default function CategoryCarousel({ title, projects, hrefs, labels }: CategoryCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const delta = direction === "left" ? -el.clientWidth : el.clientWidth;
    el.scrollTo({ left: el.scrollLeft + delta, behavior: "smooth" });
  };

  // Flechas solo si hay más de 2 proyectos (caben 2 por fila)
  const hasCarousel = projects.length > 2;

  return (
    <section className="animate-fade-in relative group/carousel">
      <div className="flex items-center gap-4 mb-6">
        <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-fg-2 whitespace-nowrap">{title}</h2>
        <div className="h-px w-full bg-gradient-to-r from-line-2 to-transparent" />
      </div>

      <div className="relative">
        {hasCarousel && (
          <button onClick={() => scroll("left")} className={`${arrowClass} -left-4 md:-left-6`} aria-label={labels.left}>
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}

        <div
          ref={scrollRef}
          className="flex flex-row flex-nowrap overflow-x-auto gap-6 snap-x snap-mandatory py-4 -my-4 [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none" }}
        >
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={hrefs[project.slug]}
              className="group relative block no-underline text-inherit transition-all duration-300 hover:-translate-y-1 snap-start flex-none w-[85%] md:w-[calc(50%-0.75rem)] rounded-xl overflow-hidden"
            >
              <ProjectCard project={project} />
            </Link>
          ))}
        </div>

        {hasCarousel && (
          <button onClick={() => scroll("right")} className={`${arrowClass} -right-4 md:-right-6`} aria-label={labels.right}>
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
      </div>
    </section>
  );
}
