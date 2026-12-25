import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import {
  getPublicCompanySettings,
  getPublicSeoSettings,
} from "@/lib/data-store";
import {
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
  getSiteOrigin,
  resolveAbsoluteUrl,
} from "@/lib/seo";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPublicSeoSettings();
  const origin = getSiteOrigin(seo);
  const ogImageUrl = resolveAbsoluteUrl(
    seo.default_og_image || "/images/products/ms-wire-nails.webp",
    origin
  );
  const twitterImageUrl = resolveAbsoluteUrl(
    seo.twitter_card_image ||
      seo.default_og_image ||
      "/images/products/ms-wire-nails.webp",
    origin
  );
  const verificationToken = seo.google_site_verification.trim();

  return {
    metadataBase: new URL(origin),
    title: {
      default: seo.site_title,
      template: `%s | ${seo.organization_name}`,
    },
    description: seo.meta_description,
    keywords: seo.keywords,
    alternates: {
      canonical: origin,
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
        { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      shortcut: [{ url: "/favicon.ico", type: "image/x-icon" }],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    manifest: "/site.webmanifest",
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: seo.organization_name,
      title: seo.og_title || seo.site_title,
      description: seo.og_description || seo.meta_description,
      url: origin,
      images: [
        {
          url: ogImageUrl,
          alt:
            seo.default_og_image_alt ||
            `${seo.organization_name} industrial steel nails and hardware`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.og_title || seo.site_title,
      description: seo.og_description || seo.meta_description,
      images: [
        {
          url: twitterImageUrl,
          alt:
            seo.twitter_card_image_alt ||
            seo.default_og_image_alt ||
            seo.organization_name,
        },
      ],
    },
    robots: {
      index: seo.robots_index,
      follow: seo.robots_follow,
    },
    verification: verificationToken ? { google: verificationToken } : undefined,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [seo, company] = await Promise.all([
    getPublicSeoSettings(),
    getPublicCompanySettings(),
  ]);

  const origin = getSiteOrigin(seo);
  const organizationLd = buildOrganizationJsonLd(seo, company, origin);
  const websiteLd = buildWebSiteJsonLd(seo, company, origin);

  const gaId = seo.google_analytics_id.trim();
  const analyticsActive = /^G-[A-Z0-9]{4,20}$/i.test(gaId);

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#111315] text-[#FFFFFF]">
        <JsonLdScript id="schema-organization" data={organizationLd} />
        <JsonLdScript id="schema-website" data={websiteLd} />
        {analyticsActive && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        )}
        {children}
      </body>
    </html>
  );
}
