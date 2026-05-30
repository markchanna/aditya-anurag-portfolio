import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/providers/lenis-provider";
import { CursorSpotlight } from "@/components/ui/cursor-spotlight";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { SectionProgress } from "@/components/ui/section-progress";
import { Navbar } from "@/components/layout/navbar";
import { SITE } from "@/constants/content";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Product Strategy, Real Estate & Operations`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "MBA Candidate and Business Professional specialising in Product Strategy, Real Estate Investment, Operations Excellence and Supply Chain Optimisation.",
  keywords: [
    "Aditya Anurag Bhyravajhula",
    "Product Strategy",
    "MBA",
    "Hult Dubai",
    "Real Estate Investment",
    "Operations",
    "Supply Chain",
    "Consulting",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} | Product · Investment · Operations`,
    description:
      "Building products, investments and operations that scale. MBA Candidate at Hult International Business School, Dubai.",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description:
      "Building products, investments and operations that scale.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  url: SITE.url,
  jobTitle: "MBA Candidate · Product Strategy · Investment Advisory",
  email: `mailto:${SITE.email}`,
  sameAs: [SITE.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Hult International Business School" },
    { "@type": "CollegeOrUniversity", name: "University of Manchester" },
    { "@type": "CollegeOrUniversity", name: "JNTU Hyderabad" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <LenisProvider>
          <CursorSpotlight />
          <ScrollProgress />
          <SectionProgress />
          <Navbar />
          <main>{children}</main>
        </LenisProvider>
      </body>
    </html>
  );
}
