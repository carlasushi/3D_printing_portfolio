"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, site } from "@/content/site";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="border-b border-ink">
      <div className="flex items-center justify-between gap-6 px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
        <Link
          href="/"
          className="shrink-0 text-[0.95rem] font-medium tracking-[-0.01em] text-ink transition-opacity duration-200 hover:opacity-55"
        >
          {site.name}
        </Link>

        <nav
          aria-label="Primary"
          className="hidden flex-1 items-center justify-center gap-7 md:flex"
        >
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[0.82rem] tracking-[-0.01em] transition-opacity duration-200 hover:opacity-55 ${
                  active ? "text-ink" : "text-ink/55"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <p className="hidden shrink-0 text-[0.72rem] tracking-[-0.01em] text-ink/45 sm:block">
          {site.tagline}
        </p>
      </div>

      <nav
        aria-label="Primary mobile"
        className="flex items-center gap-5 overflow-x-auto border-t border-ink/15 px-4 py-3 md:hidden"
      >
        {navLinks.map((link) => {
          const active =
            link.href === "/"
              ? pathname === "/"
              : pathname === link.href || pathname.startsWith(`${link.href}/`);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`shrink-0 text-[0.78rem] tracking-[-0.01em] ${
                active ? "text-ink" : "text-ink/50"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
