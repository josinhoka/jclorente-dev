import { getDictionary } from "@/data/ui";
import type { Lang } from "@/lib/i18n";
import SectionTitle from "@/components/ui/SectionTitle";

export default function ExperienceSnapshot({ lang }: { lang: Lang }) {
  const t = getDictionary(lang).home;

  return (
    <section className="py-10 md:py-16">
      <SectionTitle title={t.whatIBring} />

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {t.highlights.map((item) => (
          <article
            key={item.title}
            className="group p-6 rounded-xl border border-line bg-surface/60 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/50"
          >
            <h3 className="text-lg font-semibold text-fg group-hover:text-accent transition-colors duration-200">
              {item.title}
            </h3>
            <p className="mt-3 text-sm text-muted leading-relaxed">{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
