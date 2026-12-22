import { notFound } from "next/navigation";
import RedirectPage from "@/components/RedirectPage";
import { hasLang } from "@/lib/i18n";

export default async function Page({ params }: PageProps<"/[lang]/linkedin">) {
  const { lang } = await params;
  if (!hasLang(lang)) notFound();

  return <RedirectPage source="linkedin" lang={lang} />;
}
