import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/react";
import { Geist, Geist_Mono } from "next/font/google";

import "../globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getDictionary } from "@/data/ui";
import { hasLang, locales } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Todo el tema vive en este script, que se ejecuta una vez antes de pintar (sin parpadeo):
// - pone data-theme: la elección guardada o, si no hay, la del sistema, y sigue al sistema mientras no se elija;
// - atiende el clic de los botones [data-theme-toggle] por delegación en document, así funciona aunque
//   React no haya hidratado todavía;
// - vuelve a poner data-theme si React repinta <html> (pasa al cambiar de idioma, porque cambia el layout raíz
//   y el script no se vuelve a ejecutar).
const themeScript = `(() => {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  let chosen = null;
  try { chosen = localStorage.getItem("theme"); } catch {}
  if (chosen !== "light" && chosen !== "dark") chosen = null;
  const current = () => chosen || (mq.matches ? "dark" : "light");
  const apply = () => { const r = document.documentElement; if (r && r.dataset.theme !== current()) r.dataset.theme = current(); };
  apply();
  mq.addEventListener("change", apply);
  document.addEventListener("click", (e) => {
    if (!(e.target instanceof Element) || !e.target.closest("[data-theme-toggle]")) return;
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    chosen = next;
    try { localStorage.setItem("theme", next); } catch {}
    apply();
  });
  new MutationObserver(apply).observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-theme"] });
})();`;

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLang(lang)) return {};
  const dict = getDictionary(lang);
  return {
    metadataBase: new URL("https://jclorente.dev"),
    title: {
      default: dict.meta.siteTitle,
      template: dict.meta.titleTemplate,
    },
    ...pageMetadata(lang, "/"),
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLang(lang)) notFound();

  return (
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      // data-theme lo pone el script antes de hidratar
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex flex-col min-h-screen font-sans">

        <Navbar lang={lang} />

        <div className="w-full max-w-5xl mx-auto px-5 sm:px-8 flex-1 flex flex-col">
          {children}
        </div>

        <Footer lang={lang} />

        <Analytics />
      </body>
    </html>
  );
}
