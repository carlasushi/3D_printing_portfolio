import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/content/site";
import "./globals.css";

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${ibmPlexMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#f7f7f7] font-mono text-ink">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
