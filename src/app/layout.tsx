import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { brand } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: {
    default: `${brand.name} — современные сайты, AI и заявки для бизнеса`,
    template: `%s · ${brand.name}`,
  },
  description: brand.description,
  alternates: {
    canonical: brand.siteUrl,
  },
  openGraph: {
    title: `${brand.name} — современные сайты, AI и заявки для бизнеса`,
    description: brand.description,
    siteName: brand.name,
    url: brand.siteUrl,
    locale: "ru_BY",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>
        <div className="site-bg" aria-hidden="true" />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
