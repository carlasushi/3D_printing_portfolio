"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ScrambleText } from "@/components/scramble-text";
import { SiteLogo } from "@/components/site-logo";
import { navLinks } from "@/content/site";

function NavLink({
  href,
  label,
  active,
  className,
}: {
  href: string;
  label: string;
  active: boolean;
  className: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={href}
      className={className}
      aria-current={active ? "page" : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <ScrambleText text={label} active={hovered} durationMs={520} />
    </Link>
  );
}

const navType =
  "text-[1.35rem] font-normal uppercase leading-tight tracking-[-0.02em] sm:text-[1.55rem]";

export function SiteHeader() {
  const pathname = usePathname();
  const showNav = pathname !== "/other-projects";

  return (
    <header className="border-b border-ink">
      <div className="flex items-center justify-between gap-6 px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7">
        <SiteLogo />

        {showNav ? (
        <>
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
              <NavLink
                key={link.href}
                href={link.href}
                label={link.label}
                active={active}
                className={`${navType} ${active ? "text-ink" : "text-ink/55"}`}
              />
            );
          })}
        </nav>

        {/* Spacer so centered nav stays balanced with the logo. */}
        <span
          className="hidden w-[7.5rem] sm:block sm:w-[9.5rem] md:w-[5.6rem]"
          aria-hidden="true"
        />
        </>
        ) : null}
      </div>

      {showNav ? (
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
            <NavLink
              key={link.href}
              href={link.href}
              label={link.label}
              active={active}
              className={`shrink-0 ${navType} ${active ? "text-ink" : "text-ink/50"}`}
            />
          );
        })}
      </nav>
      ) : null}
    </header>
  );
}
