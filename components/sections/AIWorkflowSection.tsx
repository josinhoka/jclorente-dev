import { getDictionary } from "@/data/ui";
import type { Lang } from "@/lib/i18n";
import SectionTitle from "@/components/ui/SectionTitle";

/** Ancla de la sección, para el botón del inicio. */
export const AI_SECTION_ID = "como-trabajo-con-ia";

export default function AIWorkflowSection({ lang }: { lang: Lang }) {
  const t = getDictionary(lang).home.ai;

  return (
    <section id={AI_SECTION_ID} className="py-10 md:py-16 scroll-mt-24">
      <SectionTitle title={t.title} />
      <p className="max-w-2xl text-muted leading-relaxed">{t.intro}</p>

      {/* Cada tarjeta ocupa dos filas de la rejilla (título y texto) con subgrid: en una misma fila de tarjetas,
          los textos empiezan a la misma altura aunque un título ocupe más líneas que otro. */}
      <ol className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-6">
        {t.steps.map((step, i) => (
          <li
            key={step.title}
            className="row-span-2 grid grid-rows-subgrid gap-y-3 p-6 rounded-xl border border-line bg-surface/60"
          >
            <div className="flex items-start gap-3">
              <span
                aria-hidden
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 font-mono text-sm font-semibold text-accent"
              >
                {i + 1}
              </span>
              <h3 className="pt-1 font-semibold text-fg">{step.title}</h3>
            </div>
            <p className="text-sm text-muted leading-relaxed">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
