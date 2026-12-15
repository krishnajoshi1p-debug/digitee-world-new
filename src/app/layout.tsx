import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SiteChrome } from "@/components/SiteChrome";
import { SITE_CONFIG } from "@/lib/site-config";

const ibmPlexSerif = localFont({
  src: [
    { path: "./fonts/ibm-plex-serif/IBMPlexSerif-Light.ttf", weight: "300", style: "normal" },
    { path: "./fonts/ibm-plex-serif/IBMPlexSerif-LightItalic.ttf", weight: "300", style: "italic" },
    { path: "./fonts/ibm-plex-serif/IBMPlexSerif-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-serif/IBMPlexSerif-Italic.ttf", weight: "400", style: "italic" },
    { path: "./fonts/ibm-plex-serif/IBMPlexSerif-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/ibm-plex-serif/IBMPlexSerif-MediumItalic.ttf", weight: "500", style: "italic" },
    { path: "./fonts/ibm-plex-serif/IBMPlexSerif-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "./fonts/ibm-plex-serif/IBMPlexSerif-SemiBoldItalic.ttf", weight: "600", style: "italic" },
    { path: "./fonts/ibm-plex-serif/IBMPlexSerif-Bold.ttf", weight: "700", style: "normal" },
    { path: "./fonts/ibm-plex-serif/IBMPlexSerif-BoldItalic.ttf", weight: "700", style: "italic" },
  ],
  variable: "--font-ibm-plex-serif",
  display: "swap",
});

const zenDots = localFont({
  src: "./fonts/ZenDots-Regular.ttf",
  variable: "--font-zen-dots",
  weight: "400",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.companyName} | ${SITE_CONFIG.positioning}`,
    template: `%s | ${SITE_CONFIG.companyName}`,
  },
  description:
    "DIGITEE WORLD is Kota's AI-First Digital Marketing Company helping businesses grow through websites, Google Business Profile optimization, social media, Google Ads, Meta Ads, Shopping Ads, branding, and AI automation.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${SITE_CONFIG.companyName} | ${SITE_CONFIG.positioning}`,
    description:
      "We combine creativity, technology, artificial intelligence and data-driven marketing strategies to help businesses build their digital presence and grow.",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.companyName,
    locale: "en_IN",
    type: "website",
  },
};

const THEME_INIT_SCRIPT = `
(function(){
  try {
    var saved = localStorage.getItem('dw-color-mode');
    if (saved === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_CONFIG.companyName,
    url: SITE_CONFIG.siteUrl,
    description: SITE_CONFIG.positioning,
    areaServed: {
      "@type": "City",
      name: "Kota",
      containedInPlace: {
        "@type": "State",
        name: "Rajasthan",
      },
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kota",
      addressRegion: "Rajasthan",
      addressCountry: "IN",
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.companyName,
    url: SITE_CONFIG.siteUrl,
  };

  return (
    <html
      lang="en"
      className={`${ibmPlexSerif.variable} ${zenDots.variable} ${cormorant.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationJsonLd, websiteJsonLd]),
          }}
        />
        <ThemeProvider>
          <SiteChrome>{children}</SiteChrome>
        </ThemeProvider>
      </body>
    </html>
  );
}
