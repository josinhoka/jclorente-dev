import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import SectionTitle from "@/components/ui/SectionTitle";
import type { ProjectSection } from "@/types/project";

// Apartados de texto de un caso práctico. El cuerpo es markdown: párrafos, listas, negritas, enlaces, código,
// tablas (remark-gfm) e imágenes.
export default function ProjectSections({ sections }: { sections: ProjectSection[] }) {
  return (
    <>
      {sections.map((section) => (
        <section key={section.title}>
          <SectionTitle title={section.title} />
          <div className="space-y-4 text-body text-base md:text-lg leading-8">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                code: ({ children }) => (
                  <code className="rounded bg-surface-2/70 px-1.5 py-0.5 font-mono text-[0.85em] text-fg">{children}</code>
                ),
                table: ({ children }) => (
                  <div className="overflow-x-auto rounded-xl border border-line">
                    <table className="w-full text-left text-xs sm:text-sm md:text-base leading-5 md:leading-6">{children}</table>
                  </div>
                ),
                thead: ({ children }) => <thead className="bg-surface-2/60 text-fg">{children}</thead>,
                th: ({ children }) => <th className="px-2 py-2 sm:px-4 sm:py-3 font-semibold">{children}</th>,
                td: ({ children }) => <td className="border-t border-line px-2 py-2 sm:px-4 sm:py-3 text-body">{children}</td>,
                img: ({ src, alt }) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} loading="lazy" className="w-full rounded-xl border border-line" />
                ),
                ul: ({ children }) => <ul className="space-y-3 pl-5 list-disc marker:text-accent">{children}</ul>,
                strong: ({ children }) => <strong className="font-semibold text-fg">{children}</strong>,
                a: ({ href, children }) =>
                  href?.startsWith("/") ? (
                    <Link href={href} className="text-accent underline underline-offset-4 hover:no-underline">
                      {children}
                    </Link>
                  ) : (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">
                      {children}
                    </a>
                  ),
              }}
            >
              {section.body}
            </ReactMarkdown>
          </div>
        </section>
      ))}
    </>
  );
}
