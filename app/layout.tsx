import type { Metadata } from "next";
import { Geist, Geist_Mono, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://james.dimonaco.co.uk"),
  title: "James Dimonaco | Contract developer for web and AI products",
  description: "UK contract developer with 8 years of experience. I build and fix web and AI products for startups and small businesses, and review AI features for security. Part-time and remote.",
  alternates: { canonical: "/" },
  keywords: [
    "James Dimonaco",
    "Contract Developer",
    "AI Security Review",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "React Native Developer",
    "DevOps",
    "Kubernetes",
    "Freelance Developer",
    "UK Developer",
  ],
  authors: [{ name: "James Dimonaco" }],
  creator: "James Dimonaco",
  openGraph: {
    type: "website",
    locale: "en_GB",
    title: "James Dimonaco | Contract developer for web and AI products",
    description: "I build and fix web and AI products for startups and small businesses, and review AI features for security. Part-time remote contracts.",
    siteName: "James Dimonaco",
  },
  twitter: {
    card: "summary_large_image",
    title: "James Dimonaco | Contract developer for web and AI products",
    description: "I build and fix web and AI products for startups and small businesses. Part-time remote contracts.",
    creator: "@jamesdimonaco",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable} dark`}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
