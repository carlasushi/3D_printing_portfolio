import type { Metadata } from "next";
import { IBM_Plex_Mono, Special_Elite } from "next/font/google";
import "./globals.css";

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
});

const specialElite = Special_Elite({
  variable: "--font-special-elite",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Carla Paloma — Digital Fabrication / 3D Printing / Ceramics",
  description:
    "Digital fabrication portfolio documenting STL, FDM, mold, and final object stages.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${ibmPlexMono.variable} ${specialElite.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background font-mono text-ink">{children}</body>
    </html>
  );
}
