import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "../styles/globals.css";
import { AppShell } from "@/components/layout/AppShell";
import { personal } from "@/data/personal";
import { site } from "@/data/site";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Vinoth Praba — Frontend Systems Engineer",
    template: "%s · Vinoth Praba",
  },
  description: site.description,
  keywords: [
    "Vinoth Praba",
    "Software Engineer",
    "Frontend Systems Engineer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Bangalore",
    "Enterprise Frontend",
    "Design Systems",
    "Healthcare Applications",
  ],
  authors: [{ name: "Vinoth Praba" }],
  creator: "Vinoth Praba",
  metadataBase: new URL(site.url),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Vinoth Praba — Frontend Systems Engineer",
    description:
      "Frontend systems engineer building complex product interfaces with React, Next.js, and TypeScript.",
    type: "website",
    locale: "en_US",
    siteName: "Vinoth Praba",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vinoth Praba — Frontend Systems Engineer",
    description:
      "Frontend systems engineer building complex product interfaces with React, Next.js, and TypeScript.",
  },
  robots: { index: true, follow: true },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Vinoth Praba",
  jobTitle: personal.title,
  description: personal.summary,
  email: personal.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bangalore",
    addressCountry: "IN",
  },
  url: site.url,
  sameAs: [personal.linkedin, personal.github],
  worksFor: {
    "@type": "Organization",
    name: "Grasko Solutions",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-coal font-sans text-paper antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
