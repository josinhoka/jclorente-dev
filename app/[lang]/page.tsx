import { notFound } from "next/navigation";
import HeroSection from "@/components/sections/HeroSection";
import SelectedProjects from "@/components/sections/SelectedProjects";
import ExperienceSnapshot from "@/components/sections/ExperienceSnapshot";
import AIWorkflowSection from "@/components/sections/AIWorkflowSection";
import { hasLang } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLang(lang)) notFound();

  return (
    <>
      <HeroSection lang={lang} />
      <ExperienceSnapshot lang={lang} />
      <SelectedProjects lang={lang} />
      <AIWorkflowSection lang={lang} />
    </>
  );
}
