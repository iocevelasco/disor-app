import type { Metadata, Viewport } from "next";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Disor — 3D, motion y software", template: "%s · Disor" },
  description: site.description,
  openGraph: {
    title: "Disor — 3D, motion y software",
    description: site.description,
    type: "website",
    locale: "es_AR",
  },
};

export const viewport: Viewport = { themeColor: "#202123" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-jet text-ink">{children}</body>
    </html>
  );
}
