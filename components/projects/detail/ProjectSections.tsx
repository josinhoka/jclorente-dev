import Link from "next/link";
import ReactMarkdown from "react-markdown";
import SectionTitle from "@/components/ui/SectionTitle";
import type { ProjectSection } from "@/types/project";

// Apartados de texto de un caso práctico. El cuerpo es markdown sencillo: párrafos, listas, negritas y enlaces.
export default function ProjectSections({ sections }: { sections: ProjectSection[] }) {
  return (
    <>
      {sections.map((section) => (
        <section key={section.title}>
          <SectionTitle title={section.title} />
          <div className="space-y-4 text-body text-base md:text-lg leading-8">
            <ReactMarkdown
              components={{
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
