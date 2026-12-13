import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import SmoothScroll from "@/components/motion/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { COMPANY_INFO } from "@/lib/company";
import TawkChat from "@/components/chat/TawkChat";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const R2_BASE =
  process.env.NEXT_PUBLIC_R2_PUBLIC_URL?.replace(/\/$/, "") ||
  "https://pub-xxxxxxxxxxxxxxxx.r2.dev";

// Exact case-sensitive R2 key inside tiwani_images
const OG_IMAGE_URL = `${R2_BASE}/tiwani_images/Opengraph.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL("https://tiwaniconcepts.com"),
  title: {
    default:
      "Tiwani Concepts | Building Construction, Procurement & Property Sales",
    template: "%s | Tiwani Concepts",
  },
  description:
    "Tiwani Concepts specializes across the real estate value chain: building construction, procurement, and property sales in Lagos, Nigeria and worldwide.",
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", type: "image/x-icon" },
      { url: "/images/logo.png", type: "image/png" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: "/images/logo.png",
  },
  keywords: [
    "Tiwani Concepts",
    "tiwaniconcepts",
    "real estate value chain",
    "building construction Lagos",
    "construction procurement Nigeria",
    "property sales Lagos",
    "AVO Residences Oniru",
    "08028355738",
  ],
  alternates: {
    canonical: "https://tiwaniconcepts.com",
  },
  openGraph: {
    title:
      "Tiwani Concepts | Building Construction, Procurement & Property Sales",
    description:
      "Specializing in building construction, procurement, and property sales across Lagos, Nigeria and worldwide.",
    url: "https://tiwaniconcepts.com",
    siteName: "Tiwani Concepts",
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Tiwani Concepts — Real Estate Value Chain & AVO Residences",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Tiwani Concepts | Building Construction, Procurement & Property Sales",
    description:
      "Building construction, procurement, and property sales by Tiwani Concepts.",
    images: [OG_IMAGE_URL],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "RealEstateAgent", "GeneralContractor"],
  name: COMPANY_INFO.name,
  url: COMPANY_INFO.domain,
  logo: "https://tiwaniconcepts.com/images/logo.png",
  image: OG_IMAGE_URL,
  foundingDate: "2024-12",
  telephone: "+2348028355738",
  email: COMPANY_INFO.email,
  areaServed: [
    { "@type": "City", name: "Lagos" },
    { "@type": "Country", name: "Nigeria" },
    { "@type": "Place", name: "Worldwide" },
  ],
  description:
    "Tiwani Concepts specializes in the real estate value chain: building construction, procurement, and property sales.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="font-sans antialiased bg-stone text-obsidian flex flex-col min-h-screen selection:bg-brass selection:text-obsidian">
        <SmoothScroll>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScroll>
        <TawkChat />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}