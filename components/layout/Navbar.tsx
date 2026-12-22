"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import MobileMenu from "./MobileMenu";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import { navLinks } from "./navLinks";
import { profile } from "@/data/profile";
import { getDictionary } from "@/data/ui";
import { localePath, stripLang, type Lang } from "@/lib/i18n";

export default function Navbar({ lang }: { lang: Lang }) {
  const path = stripLang(usePathname() || "/");
  const dict = getDictionary(lang);
  const links = navLinks(dict);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur-md">
      <nav
        aria-label={dict.nav.main}
        className="max-w-6xl mx-auto px-5 sm:px-8 py-4 flex justify-between items-center gap-4"
      >
        <Link href={localePath(lang, "/")} aria-label={`${profile.name} · ${dict.nav.home}`}>
          {/* El PNG trae su propio fondo oscuro: mismo tamaño en los dos modos (en oscuro se funde con la página,
              en claro se ve como una baldosa), así la barra no cambia de alto al cambiar de tema. */}
          <Image
            src="/brand/logo.png"
            alt=""
            width={60}
            height={40}
            priority
            className="block h-10 w-[60px] rounded-lg brightness-105 hover:scale-105 transition"
          />
        </Link>

        <div className="flex items-center gap-6 md:gap-8">
          <div className="hidden md:flex gap-8">
            {links.map((link) => {
              const active = path === link.href || path.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={localePath(lang, link.href)}
                  aria-current={active ? "page" : undefined}
                  className={`transition ${active ? "text-accent" : "text-body hover:text-accent"}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitcher lang={lang} />
            <ThemeToggle lang={lang} />
            <MobileMenu lang={lang} />
          </div>
        </div>
      </nav>
    </header>
  );
}
