import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter, Dancing_Script } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aanandd02.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Purnima ❤️ | Every Beautiful Story Begins With One Beautiful Soul.",
  description:
    "A luxury romantic keepsake dedicated to Purnima. You are the most beautiful chapter of my life.",
  keywords: ["Purnima", "Love Story", "Romantic Gallery", "Wedding Journey"],
  authors: [{ name: "Dedicated to Purnima" }],
  openGraph: {
    title: "Purnima ❤️",
    description: "Every Beautiful Story Begins With One Beautiful Soul.",
    type: "website",
    locale: "en_US",
    siteName: "Purnima",
  },
  twitter: {
    card: "summary_large_image",
    title: "Purnima ❤️",
    description: "Every Beautiful Story Begins With One Beautiful Soul.",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${dancingScript.variable}`}
    >
      <body className="bg-primary text-white font-body selection:bg-rose-gold/40 antialiased min-h-screen film-grain warm-vignette">
        {children}
      </body>
    </html>
  );
}
