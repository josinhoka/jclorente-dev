import { getDictionary } from "@/data/ui";
import type { Lang } from "@/lib/i18n";
import SectionTitle from "@/components/ui/SectionTitle";

/** Ancla de la sección, para el botón del inicio. */
export const AI_SECTION_ID = "como-trabajo-con-ia";

export default function AIWorkflowSection({ lang }: { lang: Lang }) {
  const t = getDictionary(lang).home.ai;

  return (
    <section id={AI_SECTION_ID} className="py-20 scroll-mt-8">
      <SectionTitle title={t.title} />
      <p className="max-w-2xl text-muted leading-relaxed">{t.intro}</p>

      <ol className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {t.steps.map((step, i) => (
          <li key={step.title} className="flex gap-4 p-6 rounded-xl border border-line bg-surface/60">
            <span
              aria-hidden
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 font-mono text-sm font-semibold text-accent"
            >
              {i + 1}
            </span>
            <div>
              <h3 className="font-semibold text-fg">{step.title}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
