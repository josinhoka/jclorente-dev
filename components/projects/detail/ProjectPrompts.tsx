import SectionTitle from "@/components/ui/SectionTitle";
import type { ProjectPrompt } from "@/types/project";

// Prompts usados con un agente de IA, tal cual se escribieron. Cada uno va plegado (<details>, sin JavaScript)
// con su título, la rama a la que dio lugar y cuánto tardó el agente.
export default function ProjectPrompts({
  title,
  intro,
  branchLabel,
  prompts,
}: {
  title: string;
  intro: string;
  branchLabel: string;
  prompts: ProjectPrompt[];
}) {
  return (
    <section>
      <SectionTitle title={title} />
      <p className="text-body text-base md:text-lg leading-8">{intro}</p>

      <div className="mt-8 space-y-4">
        {prompts.map((p) => (
          <details key={p.title} className="group rounded-xl border border-line bg-surface/60 open:border-accent/40">
            <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4 [&::-webkit-details-marker]:hidden">
              <span
                aria-hidden
                className="text-accent transition-transform duration-200 group-open:rotate-90"
              >
                ▸
              </span>
              <span className="font-semibold text-fg">{p.title}</span>
              {p.branch && (
                <span className="text-sm text-muted">
                  {branchLabel}: <code className="font-mono text-fg-2">{p.branch}</code>
                </span>
              )}
              {p.duration && (
                <span className="ml-auto rounded-md border border-line-2/60 bg-surface-2/50 px-2 py-0.5 font-mono text-xs text-muted">
                  {p.duration}
                </span>
              )}
            </summary>
            <pre className="whitespace-pre-wrap break-words border-t border-line px-5 py-4 font-mono text-sm leading-6 text-body">
              {p.text}
            </pre>
          </details>
        ))}
      </div>
    </section>
  );
}
