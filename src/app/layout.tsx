import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Senithu Software Solutions | Best Software Development Sri Lanka",
    template: "%s | Senithu Software Solutions",
  },
  description:
    "Empowering Businesses through Innovative Digital Excellence. Leading software development, web development, mobile apps, SaaS, email solutions & web hosting in Sri Lanka.",
  keywords: [
    "Best Software Development Sri Lanka",
    "IT Solutions Kotugoda",
    "Mobile App Developers Sri Lanka",
    "Web Development Sri Lanka",
    "SaaS Development",
    "Custom Software Solutions",
    "Senithu Software Solutions",
    "Web Hosting Sri Lanka",
  ],
  authors: [{ name: "Senithu Software Solutions" }],
  creator: "Senithu Software Solutions",
  metadataBase: new URL("https://senithu.lk"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://senithu.lk",
    siteName: "Senithu Software Solutions",
    title: "Senithu Software Solutions | Best Software Development Sri Lanka",
    description:
      "Empowering Businesses through Innovative Digital Excellence. Leading IT solutions provider in Sri Lanka.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Senithu Software Solutions",
    description:
      "Empowering Businesses through Innovative Digital Excellence.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
