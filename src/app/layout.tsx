import type { Metadata, Viewport } from "next";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Disor — Diseño 3D multimedia", template: "%s · Disor" },
  description: site.description,
  openGraph: {
    title: "Disor — Diseño 3D multimedia",
    description: site.description,
    type: "website",
    locale: "es_AR",
  },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-disor-black text-disor-white">{children}</body>
    </html>
  );
}
