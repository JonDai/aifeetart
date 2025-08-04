import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
});

export const metadata: Metadata = {
  title: {
    default: "AIFeetArt.com - AI-Powered Foot Art Creation Platform",
    template: "%s | AIFeetArt.com",
  },
  description: "Transform your creative vision into stunning foot art with our AI-powered platform. Create, customize, and download beautiful artistic imagery.",
  keywords: ["AI art", "foot art", "digital art", "AI generation", "creative platform"],
  authors: [{ name: "AIFeetArt Team" }],
  creator: "AIFeetArt.com",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aifeetart.com",
    title: "AIFeetArt.com - AI-Powered Foot Art Creation Platform",
    description: "Transform your creative vision into stunning foot art with our AI-powered platform.",
    siteName: "AIFeetArt.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "AIFeetArt.com - AI-Powered Foot Art Creation Platform",
    description: "Transform your creative vision into stunning foot art with our AI-powered platform.",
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
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${lora.variable} font-body antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
