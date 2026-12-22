import TechBadge from "@/components/experience/TechBadge";
import type { Project } from "@/types/project";

const MAX_TECH = 5;

export default function ProjectCard({ project }: { project: Project }) {
  const shown = project.technologies.slice(0, MAX_TECH);
  const more = project.technologies.length - shown.length;

  return (
    <div className="relative h-full p-6 rounded-xl border border-line bg-surface/60 backdrop-blur-sm transition-all duration-300 group-hover:border-accent/50 flex flex-col justify-between gap-4 overflow-hidden">
      {/* Destacados: raya del color de acento abajo */}
      {project.featured && (
        <div className="absolute bottom-0 left-0 w-full h-1 bg-accent/80 opacity-80 group-hover:opacity-100 transition-opacity" />
      )}

      <div>
        <div className="flex justify-between items-start gap-4 mb-3">
          <h3 className="font-semibold text-lg text-fg group-hover:text-accent transition-colors duration-200">
            {project.title}
          </h3>

          {project.year && (
            <span className="text-xs font-mono text-muted bg-surface-2/50 border border-line-2/50 px-2 py-1 rounded-md shrink-0">
              {project.year}
            </span>
          )}
        </div>

        <p className="text-sm text-muted line-clamp-3 leading-relaxed">{project.description}</p>
      </div>

      {shown.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {shown.map((tech) => (
            <TechBadge key={tech} label={tech} />
          ))}
          {more > 0 && <TechBadge label={`+${more}`} />}
        </div>
      )}
    </div>
  );
}
