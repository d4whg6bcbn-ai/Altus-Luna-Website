import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://altusluna.com"),
  title: {
    default: "Altus Luna | Drone Video, Editing & Websites in Cyprus",
    template: "%s | Altus Luna",
  },
  description:
    "Premium cinematic drone shooting, aerial filming, video editing, web design and social-ready content for businesses in Cyprus.",
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      el: "/gr",
    },
  },
  icons: {
    icon: [
      { url: "/favicon.svg?v=6", type: "image/svg+xml" },
      { url: "/favicon.png?v=6", sizes: "512x512", type: "image/png" },
      { url: "/favicon.ico?v=6", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
    ],
    shortcut: "/favicon.ico?v=6",
    apple: "/apple-touch-icon.png?v=6",
  },
  openGraph: {
    title: "Altus Luna | Drone Video, Editing & Websites in Cyprus",
    description:
      "Premium cinematic drone shooting, aerial filming, video editing, web design and social-ready content for businesses in Cyprus.",
    url: "https://altusluna.com",
    siteName: "Altus Luna",
    images: [
      {
        url: "/images/altus-luna-og-summit.png",
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
  },
  twitter: {
    title: "Altus Luna | Drone Video, Editing & Websites in Cyprus",
    description:
      "Premium cinematic drone shooting, aerial filming, video editing, web design and social-ready content for businesses in Cyprus.",
    images: ["/images/altus-luna-og-summit.png"],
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
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
