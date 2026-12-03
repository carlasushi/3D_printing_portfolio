"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SiteLogo } from "@/components/site-logo";
import { navLinks } from "@/content/site";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="border-b border-ink">
      <div className="flex items-center justify-between gap-6 px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
        <SiteLogo />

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
                className={`text-[0.95rem] font-bold uppercase tracking-[0.12em] transition-opacity duration-200 hover:opacity-55 sm:text-[1.05rem] ${
                  active ? "text-ink" : "text-ink/55"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Spacer so centered nav stays balanced with the logo. */}
        <span className="hidden w-[4.75rem] sm:block sm:w-[5.75rem] lg:w-[6.5rem]" aria-hidden="true" />
      </div>

      <nav
        aria-label="Primary mobile"
        className="flex items-center gap-5 overflow-x-auto border-t border-ink px-4 py-3 md:hidden"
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
              className={`shrink-0 text-[0.95rem] font-bold uppercase tracking-[0.12em] sm:text-[1.05rem] ${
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
