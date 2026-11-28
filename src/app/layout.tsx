import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { ClientProviders } from "@/components/ui/client-providers";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "RJ GROUPS | Premium Multi-Service Business Solutions",
  description:
    "RJ GROUPS - Your trusted partner for recruitment, tourism, travel booking, accommodation, vehicle services, and financial services. One destination for all your business needs.",
  keywords: [
    "recruitment",
    "tourism",
    "travel booking",
    "accommodation",
    "vehicle services",
    "financial services",
    "RJ GROUPS",
    "multi-service business",
  ],
  authors: [{ name: "RJ GROUPS" }],
  openGraph: {
    title: "RJ GROUPS | Premium Multi-Service Business Solutions",
    description:
      "Your trusted partner for recruitment, tourism, travel booking, accommodation, vehicle services, and financial services.",
    type: "website",
    locale: "en_US",
    siteName: "RJ GROUPS",
    images: [
      {
        url: "/images/logo.png",
        width: 1200,
        height: 630,
        alt: "RJ GROUPS - Multi-Service Partner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RJ GROUPS | Premium Multi-Service Business Solutions",
    description:
      "Your trusted partner for recruitment, tourism, travel booking, accommodation, vehicle services, and financial services.",
    images: ["/images/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080808",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${playfair.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <ClientProviders>
            <Navbar />
            <main className="flex flex-col flex-1 pt-20 lg:pt-20">{children}</main>
            <Footer />
          </ClientProviders>
        </ThemeProvider>
      </body>
    </html>
  );
}