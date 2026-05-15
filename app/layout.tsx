import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Inter, Oswald } from "next/font/google";

import { Footer } from "@/components/footer";
import { FloatingCallButton } from "@/components/floating-call-button";
import { Navbar } from "@/components/navbar";
import { companyInfo } from "@/lib/site-data";

import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald" });

export const metadata: Metadata = {
  title: {
    default: "Quality Handyman Services | Handyman Services in Tampa Bay Florida",
    template: "%s | Quality Handyman Services",
  },
  description:
    "Professional handyman services in Tampa Bay Florida, plus dependable repair work. Friendly, detail-oriented help homeowners can trust.",
  keywords: [
    "handyman services in Tampa Bay Florida",
    "handyman services in Tampa Bay FL",
    "residential repairs Tampa Bay Florida",
    "home improvement Tampa Bay Florida",
    "Quality Handyman Services",
  ],
  applicationName: companyInfo.name,
  category: "Home services",
  openGraph: {
    title: "Quality Handyman Services",
    description:
      "Professional handyman services in Tampa Bay Florida, plus dependable repair work.",
    type: "website",
    locale: "en_US",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: companyInfo.name,
  areaServed: companyInfo.serviceArea,
  telephone: companyInfo.phoneDisplay,
  email: companyInfo.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: companyInfo.city,
    addressRegion: "AL",
    addressCountry: "US",
  },
  founder: companyInfo.owner,
  description: companyInfo.tagline,
  serviceType: ["Residential cleaning", "Deep cleaning", "Organizing", "Handyman repairs", "Home maintenance"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable}`}>
      <body className="font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <div className="relative min-h-screen overflow-x-clip">
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingCallButton />
        </div>
      </body>
    </html>
  );
}
