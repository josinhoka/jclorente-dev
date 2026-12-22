"use client";

import Link from "next/link";
import ProjectCard from "@/components/projects/ProjectCard";
import CarouselDots from "@/components/ui/CarouselDots";
import { carouselArrowClass, useCarousel } from "@/components/ui/useCarousel";
import type { Project } from "@/types/project";

interface CategoryCarouselProps {
  title: string;
  /** Ya ordenados: los destacados primero. */
  projects: Project[];
  /** Ruta de cada proyecto ya con el prefijo de idioma. */
  hrefs: Record<string, string>;
  labels: { left: string; right: string };
}

/**
 * Proyectos de una categoría en una fila deslizable: una tarjeta (y un trozo de la siguiente) en móvil y dos desde
 * tablet. Si no caben todas, salen flechas (tablet y PC) y puntos (todas las pantallas).
 */
export default function CategoryCarousel({ title, projects, hrefs, labels }: CategoryCarouselProps) {
  const { ref: rowRef, update, overflow, atStart, atEnd, page, goTo, isVisible } = useCarousel();

  return (
    <section className="animate-fade-in">
      <div className="flex items-center gap-4 mb-6">
        <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-fg-2 shrink-0">{title}</h2>
        <div className="h-px w-full bg-gradient-to-r from-line-2 to-transparent" />
      </div>

      <div className="relative">
        {overflow && (
          <button onClick={() => page("left")} disabled={atStart} className={`${carouselArrowClass} -left-5`} aria-label={labels.left}>
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}

        <div
          ref={rowRef}
          onScroll={update}
          className="flex flex-row flex-nowrap overflow-x-auto gap-6 snap-x snap-mandatory py-4 -my-4 [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none" }}
        >
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={hrefs[project.slug]}
              className="group relative block no-underline text-inherit transition-all duration-300 hover:-translate-y-1 snap-start flex-none w-[85%] md:w-[calc(50%-0.75rem)] rounded-xl"
            >
              <ProjectCard project={project} />
            </Link>
          ))}
        </div>

        {overflow && (
          <button onClick={() => page("right")} disabled={atEnd} className={`${carouselArrowClass} -right-5`} aria-label={labels.right}>
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
      </div>

      {overflow && <CarouselDots labels={projects.map((p) => p.title)} isVisible={isVisible} goTo={goTo} />}
    </section>
  );
}
