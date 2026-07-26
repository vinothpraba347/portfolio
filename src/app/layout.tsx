import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "../styles/globals.css";
import { AppShell } from "@/components/layout/AppShell";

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
    default: "Vinoth P — AI Operating System",
    template: "%s · Vinoth AI",
  },
  description:
    "Software Engineer building enterprise frontend systems with React, Next.js, TypeScript, and AI-assisted development. Explore my projects, skills, and experience.",
  keywords: [
    "Vinoth P",
    "Software Engineer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Frontend Engineer",
    "Bangalore",
    "AI Assisted Development",
    "Enterprise Frontend",
    "Micro Frontends",
    "Healthcare Applications",
  ],
  authors: [{ name: "Vinoth P" }],
  creator: "Vinoth P",
  metadataBase: new URL("https://vinoth-ai.vercel.app"),
  openGraph: {
    title: "Vinoth P — AI Operating System",
    description:
      "Software Engineer building enterprise frontend systems. Explore my AI-powered portfolio.",
    type: "website",
    locale: "en_US",
    siteName: "Vinoth AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vinoth P — AI Operating System",
    description: "Software Engineer building enterprise frontend systems.",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans antialiased bg-bg text-text-primary min-h-screen">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
