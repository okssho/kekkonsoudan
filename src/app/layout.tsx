import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Noto_Sans_JP, Shippori_Mincho } from "next/font/google";
import { siteConfig } from "@/data/siteConfig";
import "./globals.css";

const shippori = Shippori_Mincho({
  variable: "--font-shippori",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const title = `${siteConfig.name}（${siteConfig.nameKana}）| 20代・30代のためのパーソナル結婚相談所`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - パーソナル結婚相談所`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FDFBF7",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "LocalBusiness"],
  "@id": `${siteConfig.url}/#business`,
  name: siteConfig.name,
  alternateName: siteConfig.nameKana,
  description: siteConfig.description,
  url: siteConfig.url,
  image: siteConfig.ogImage,
  email: siteConfig.contact.email,
  priceRange: "¥¥",
  areaServed: { "@type": "Country", name: "Japan" },
  address: {
    "@type": "PostalAddress",
    addressCountry: "JP",
    addressRegion: siteConfig.contact.region,
    addressLocality: siteConfig.contact.locality,
  },
  openingHours: siteConfig.contact.openingHours,
  sameAs: [siteConfig.contact.instagramUrl, siteConfig.contact.noteUrl],
  founder: {
    "@type": "Person",
    name: siteConfig.counselor.name,
    jobTitle: siteConfig.counselor.role,
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "料金プラン",
    itemListElement: siteConfig.price.plans.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      description: plan.description,
    })),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className={`${shippori.variable} ${notoSansJP.variable} ${cormorant.variable} antialiased`}
    >
      <body className="min-h-screen font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
