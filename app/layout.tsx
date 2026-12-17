import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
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
  // UPDATE THIS to your actual domain when deployed
  metadataBase: new URL("https://james.dimonaco.co.uk"),
  title: "James Dimonaco | Contract engineer for AI and health-tech",
  description: "UK contract engineer with 8 years of experience. I build AI and health-tech products that pass security review: SOC 2 on Vanta, HIPAA-aware design, and AI security. TypeScript, Next.js, React Native and infrastructure.",
  keywords: [
    "James Dimonaco",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "React Native Developer",
    "DevOps",
    "Kubernetes",
    "Freelance Developer",
    "Contract Developer",
    "UK Developer",
    "SOC 2",
    "Vanta",
    "HIPAA",
    "AI Security",
  ],
  authors: [{ name: "James Dimonaco" }],
  creator: "James Dimonaco",
  openGraph: {
    type: "website",
    locale: "en_GB",
    title: "James Dimonaco | Contract engineer for AI and health-tech",
    description: "Contract engineer with 8 years of experience. I build AI and health-tech products that pass security review: SOC 2 on Vanta, HIPAA-aware design, and AI security.",
    siteName: "James Dimonaco",
  },
  twitter: {
    card: "summary_large_image",
    title: "James Dimonaco | Contract engineer for AI and health-tech",
    description: "Contract engineer for AI and health-tech products that pass security review.",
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
        <Analytics />
      </body>
    </html>
  );
}
