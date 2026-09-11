import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/toast";
import MobileNav from "@/components/mobile-nav";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Dazzling Beauty Salon | Luxury Beauty Experience in Samana, Punjab",
  description:
    "Samana's premier luxury beauty salon offering bridal makeup, airbrush cosmetics, hair smoothing, keratin, hydra facials, and high-end beauty rituals.",
  metadataBase: new URL("https://dazzling-beauty-salon.vercel.app"),
  alternates: { canonical: "https://dazzling-beauty-salon.vercel.app" },
  openGraph: {
    title: "Dazzling Beauty Salon | Luxury Beauty Experience",
    description:
      "Samana's premier luxury beauty salon offering bridal makeup, hair smoothing, hydra facials, and luxury appointments.",
    url: "https://dazzling-beauty-salon.vercel.app",
    siteName: "Dazzling Beauty Salon",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#faf9f6",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable} ${playfair.variable} scroll-smooth`}>
      <body className="antialiased bg-[#fdf9f4] text-[#2c1f0e] min-h-screen font-body">
        {children}
        <ToastProvider />
        <MobileNav />
      </body>
    </html>
  );
}
