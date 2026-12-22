import ReactMarkdown from "react-markdown";
import TechBadge from "./TechBadge";
import type { Experience } from "@/types/experience";

interface ExperienceCardProps {
  experience: Experience;
  /** Texto para un periodo que sigue en curso («Actualidad» / «Present»). */
  presentLabel: string;
}

function period({ start, end }: Experience, presentLabel: string) {
  if (end === "present") return `${start} – ${presentLabel}`;
  return start === end ? start : `${start} – ${end}`;
}

export default function ExperienceCard({ experience, presentLabel }: ExperienceCardProps) {
  return (
    <div className="group border border-line rounded-xl p-6 lg:p-8 bg-surface/60 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/50">
      <div className="flex flex-col md:flex-row justify-between md:items-start gap-4 mb-4">
        <div>
          <h3 className="text-xl font-bold text-fg group-hover:text-accent transition-colors duration-200">
            {experience.company}
          </h3>
          <p className="text-lg font-medium text-body mt-1">{experience.role}</p>
        </div>

        <div className="text-left md:text-right shrink-0">
          <p className="text-sm font-mono text-muted bg-surface-2/50 border border-line-2/50 px-2.5 py-1 rounded-md inline-block mb-2 md:mb-1">
            {period(experience, presentLabel)}
          </p>
          <p className="text-sm text-subtle block">{experience.location}</p>
        </div>
      </div>

      <div className="mt-4 text-muted leading-relaxed text-sm md:text-base [&_strong]:text-body">
        <ReactMarkdown>{experience.description}</ReactMarkdown>
      </div>

      {experience.technologies.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-line/50">
          {experience.technologies.map((tech) => (
            <TechBadge key={tech} label={tech} />
          ))}
        </div>
      )}
    </div>
  );
}
