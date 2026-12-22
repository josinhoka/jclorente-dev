import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageTitle from "@/components/ui/PageTitle";
import { profile } from "@/data/profile";
import { getDictionary } from "@/data/ui";
import { hasLang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLang(lang)) return {};
  const t = getDictionary(lang).contact;
  return pageMetadata(lang, "/contact", { title: t.title, description: t.text });
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLang(lang)) notFound();

  const t = getDictionary(lang).contact;
  const linkClass = "hover:text-accent transition";

  return (
    <main className="w-full min-w-0 max-w-5xl mx-auto py-12">
      <PageTitle title={t.title} />

      <p className="mt-8 max-w-2xl text-body text-lg">{t.text}</p>

      <div className="mt-12 flex justify-center gap-4 text-muted">
        <a href={`mailto:${profile.email}`} className={linkClass}>
          {t.email}
        </a>
        <span aria-hidden>|</span>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
          GitHub
        </a>
        <span aria-hidden>|</span>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
          LinkedIn
        </a>
      </div>
    </main>
  );
}
