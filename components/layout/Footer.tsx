import Link from "next/link";
import { profile } from "@/data/profile";
import { getDictionary } from "@/data/ui";
import { localePath, type Lang } from "@/lib/i18n";
import { navLinks } from "./navLinks";

export default function Footer({ lang }: { lang: Lang }) {
  const dict = getDictionary(lang);

  return (
    <footer className="mt-24 border-t border-line">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col md:flex-row justify-between gap-6">
        <div>
          <p className="font-semibold text-fg">{profile.name}</p>
          <p className="mt-2 text-muted">{profile.headline[lang]}</p>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-3 text-muted">
          {navLinks(dict).map((link) => (
            <Link key={link.href} href={localePath(lang, link.href)}>
              {link.label}
            </Link>
          ))}
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
