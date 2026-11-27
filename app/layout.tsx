import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/lib/profile";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Portfolio von Boris Fotso Tene: Full-Stack-Entwicklung, Softwaretest und DevOps auf AWS, dazu RAG- und KI-Projekte. Ab sofort verfügbar, deutschlandweit. Mit KI-Assistent.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} | Full-Stack, Test & DevOps`,
    template: `%s | ${profile.name}`,
  },
  description,
  authors: [{ name: profile.name, url: siteUrl }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "/",
    siteName: `${profile.name} Portfolio`,
    title: `${profile.name} | Full-Stack, Test & DevOps`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | Full-Stack, Test & DevOps`,
    description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="de"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
