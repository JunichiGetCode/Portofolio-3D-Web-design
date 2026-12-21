import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { portfolioConfig } from "@/config/portfolio.config";

export const metadata: Metadata = {
  title: `${portfolioConfig.personal.name} | ${portfolioConfig.personal.role}`,
  description: `${portfolioConfig.personal.name} — ${portfolioConfig.personal.role}. Interactive 3D WebGL Room & Neo-Brutalist Scroll-Pinned Portfolio Template built with Next.js, Three.js, and Tailwind CSS.`,
  keywords: [
    portfolioConfig.personal.name,
    "Web Developer",
    "Mobile Developer",
    "Three.js 3D Portfolio",
    "Next.js Portfolio",
    "Scroll Pinning Portfolio",
    "Neo-Brutalism",
    "Open Source Starter Template",
  ],
  authors: [{ name: portfolioConfig.personal.name }],
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    shortcut: "/icon.svg",
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: `${portfolioConfig.personal.name} | 3D Interactive Portfolio`,
    description: `Explore ${portfolioConfig.personal.name}'s interactive 3D WebGL room and Neo-Brutalist scroll-pinned portfolio suite.`,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-surface-950 text-white font-sans antialiased noise-bg">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
