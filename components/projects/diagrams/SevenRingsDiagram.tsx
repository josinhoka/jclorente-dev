import SectionTitle from "@/components/ui/SectionTitle";
import type { Lang } from "@/lib/i18n";

// Diagrama de arquitectura de 7rings hecho con HTML (se adapta al ancho y a los dos temas).
// Arriba, el flujo de datos de arriba abajo; debajo, el ciclo de mejora con los avisos.

const text = {
  es: {
    title: "Arquitectura",
    nodes: [
      { name: "Curso en audio", detail: "unos 15.000 mp3" },
      { name: "Procesador · Python", detail: "indexa · Whisper large-v3 en GPU · enriquece con lotes JSON en Claude Code" },
      { name: "Base de datos", detail: "SQLite (migraciones también para PostgreSQL) · catálogo | progreso" },
      { name: "App web · Spring Boot", detail: "Java 21 · Flyway · tarjetas, niveles, conversaciones" },
      { name: "Navegador", detail: "PC y móvil por HTTPS" },
    ],
    writes: "escribe solo el catálogo",
    reads: "lee el catálogo, escribe el progreso",
    loopTitle: "Ciclo de mejora",
    loop: ["Aviso ⚠️ desde la app", "Lo reproduzco", "Corrección con Claude Code", "Tests + navegador", "Documentado"],
  },
  en: {
    title: "Architecture",
    nodes: [
      { name: "Audio course", detail: "about 15,000 mp3 files" },
      { name: "Processor · Python", detail: "indexes · Whisper large-v3 on GPU · enriches with JSON batches in Claude Code" },
      { name: "Database", detail: "SQLite (migrations for PostgreSQL too) · catalogue | progress" },
      { name: "Web app · Spring Boot", detail: "Java 21 · Flyway · cards, levels, conversations" },
      { name: "Browser", detail: "PC and phone over HTTPS" },
    ],
    writes: "writes only the catalogue",
    reads: "reads the catalogue, writes progress",
    loopTitle: "Improvement loop",
    loop: ["⚠️ report from the app", "I reproduce it", "Fix with Claude Code", "Tests + browser", "Documented"],
  },
} satisfies Record<Lang, unknown>;

function Arrow({ label, both = false }: { label?: string; both?: boolean }) {
  return (
    <div className="flex items-center gap-3 pl-6 py-1 text-subtle">
      <span aria-hidden className="text-lg leading-none">
        {both ? "⇅" : "↓"}
      </span>
      {label && <span className="text-xs text-muted">{label}</span>}
    </div>
  );
}

export default function SevenRingsDiagram({ lang }: { lang: Lang }) {
  const t = text[lang];
  const [audio, processor, db, app, browser] = t.nodes;
  const node = (n: { name: string; detail: string }, highlight = false) => (
    <div
      className={`rounded-xl border px-4 py-3 sm:flex sm:items-baseline sm:gap-4 ${
        highlight ? "border-accent/50 bg-accent/10" : "border-line bg-surface/60"
      }`}
    >
      <p className="font-semibold text-fg text-sm sm:w-48 sm:shrink-0">{n.name}</p>
      <p className="mt-1 sm:mt-0 text-sm text-muted leading-relaxed">{n.detail}</p>
    </div>
  );

  return (
    <section>
      <SectionTitle title={t.title} />

      <figure className="mt-8 space-y-8">
        <div className="flex flex-col">
          {node(audio)}
          <Arrow />
          {node(processor)}
          <Arrow label={t.writes} />
          {node(db, true)}
          <Arrow label={t.reads} both />
          {node(app)}
          <Arrow both />
          {node(browser)}
        </div>

        <div className="rounded-xl border border-dashed border-line-2 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">{t.loopTitle}</p>
          <ol className="mt-3 flex flex-wrap items-center gap-2 text-sm text-body">
            {t.loop.map((step, i) => (
              <li key={step} className="flex items-center gap-2">
                {i > 0 && (
                  <span aria-hidden className="text-subtle">
                    →
                  </span>
                )}
                <span className="rounded-md bg-surface-2/70 px-2.5 py-1">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </figure>
    </section>
  );
}
