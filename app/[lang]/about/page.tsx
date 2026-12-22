import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageTitle from "@/components/ui/PageTitle";
import { about } from "@/data/about";
import { hasLang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLang(lang)) return {};
  return pageMetadata(lang, "/about", { title: about[lang].title, description: about[lang].paragraphs[0] });
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLang(lang)) notFound();

  const content = about[lang];

  return (
    <main className="w-full min-w-0 max-w-5xl mx-auto py-12">
      <PageTitle title={content.title} />

      <div className="mt-10 space-y-8 max-w-3xl">
        {content.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-lg text-body leading-8">
            {paragraph}
          </p>
        ))}
      </div>
    </main>
  );
}
