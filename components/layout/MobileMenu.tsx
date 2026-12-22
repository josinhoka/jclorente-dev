"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

import { navLinks } from "./navLinks";
import { getDictionary } from "@/data/ui";
import { localePath, stripLang, type Lang } from "@/lib/i18n";

export default function MobileMenu({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const path = stripLang(usePathname() || "/");
  const dict = getDictionary(lang);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu}
        className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-fg-2"
      >
        {open ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
      </button>

      {open && (
        <>
          <div onClick={() => setOpen(false)} className="md:hidden fixed inset-x-0 bottom-0 top-[73px] bg-black/40 z-40" />

          <div
            id="mobile-menu"
            className="md:hidden fixed top-20 left-5 right-5 rounded-2xl bg-bg border border-line shadow-xl p-6 space-y-6 z-50"
          >
            {navLinks(dict).map((link) => {
              const active = path === link.href || path.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={localePath(lang, link.href)}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`block text-xl ${active ? "text-accent" : "text-fg-2 hover:text-accent"}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}
