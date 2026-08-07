"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Language } from "@/lib/copy";

export default function LanguageToggle({
  currentLang,
}: {
  currentLang: Language;
}) {
  const pathname = usePathname();

  const redirectedPathName = (locale: string) => {
    if (!pathname) return `/${locale}`;
    const segments = pathname.split("/");
    segments[1] = locale;
    return segments.join("/");
  };

  return (
    <div className="inline-flex items-center rounded-lg border border-line bg-xolo/70 p-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ash">
      <Link
        href={redirectedPathName("es")}
        className={`rounded-md px-2.5 py-1.5 transition ${
          currentLang === "es"
            ? "bg-copal text-obsidian"
            : "hover:text-copal"
        }`}
        aria-pressed={currentLang === "es"}
      >
        ES
      </Link>
      <Link
        href={redirectedPathName("en")}
        className={`rounded-md px-2.5 py-1.5 transition ${
          currentLang === "en"
            ? "bg-copal text-obsidian"
            : "hover:text-copal"
        }`}
        aria-pressed={currentLang === "en"}
      >
        EN
      </Link>
    </div>
  );
}
