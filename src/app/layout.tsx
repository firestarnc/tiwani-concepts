import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import SmoothScroll from "@/components/motion/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://tiwaniconcepts.com"),
  title: {
    default: "Tiwani Concepts | Construction & Real Estate Development",
    template: "%s | Tiwani Concepts",
  },
  description:
    "Residential construction, structural renovations, and real estate project delivery by Tiwani Concepts. Serving clients in Lagos, Nigeria and worldwide.",
  keywords: [
    "Tiwani Concepts",
    "tiwaniconcepts",
    "construction company Lagos",
    "real estate developer Nigeria",
    "residential building contractor",
    "property development and remodeling",
  ],
  alternates: {
    canonical: "https://tiwaniconcepts.com",
  },
  openGraph: {
    title: "Tiwani Concepts | Construction & Real Estate Development",
    description:
      "Explore completed and ongoing residential, commercial, and remodeling projects delivered by Tiwani Concepts.",
    url: "https://tiwaniconcepts.com",
    siteName: "Tiwani Concepts",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tiwani Concepts | Construction & Real Estate Development",
    description:
      "Residential builds, structural renovations, and real estate project delivery by Tiwani Concepts.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: "Tiwani Concepts",
  url: "https://tiwaniconcepts.com",
  email: "info@tiwaniconcepts.com",
  areaServed: [
    { "@type": "City", name: "Lagos" },
    { "@type": "Country", name: "Nigeria" },
    { "@type": "Place", name: "Worldwide" },
  ],
  description:
    "Residential construction, remodeling, and real estate project delivery by Tiwani Concepts.",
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