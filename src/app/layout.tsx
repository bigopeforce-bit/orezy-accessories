import type { Metadata } from "next";
import "./globals.css";
import { getSettings } from "@/lib/db";
import { StoreProvider } from "@/components/store-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = getSettings();
  return {
    title: { default: settings.seo.title, template: `%s | ${settings.brand.name}` },
    description: settings.seo.description,
    keywords: settings.seo.keywords,
    openGraph: {
      title: settings.seo.title,
      description: settings.seo.description,
      type: "website",
      siteName: settings.brand.name,
    },
    robots: { index: true, follow: true },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = getSettings();
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <SiteHeader settings={settings} />
          <main>{children}</main>
          <SiteFooter settings={settings} />
        </StoreProvider>
      </body>
    </html>
  );
}
