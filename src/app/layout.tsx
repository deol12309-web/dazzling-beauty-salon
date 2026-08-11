import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dazzling Beauty Salon | Luxury Beauty Experience",
  description: "A premium ladies beauty salon offering bridal makeup, party makeup, hair styling, facials, skincare, and luxury appointments.",
  metadataBase: new URL("https://dazzlingbeautysalon.in"),
  alternates: { canonical: "https://dazzlingbeautysalon.in" },
  openGraph: {
    title: "Dazzling Beauty Salon | Luxury Beauty Experience",
    description: "Book a luxurious beauty appointment with premium service, polished design, and flawless finishes.",
    url: "https://dazzlingbeautysalon.in",
    siteName: "Dazzling Beauty Salon",
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "Dazzling Beauty Salon" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dazzling Beauty Salon | Luxury Beauty Experience",
    description: "Premium beauty salon experience with luxury appointments and modern beauty services.",
    images: ["/og-image.svg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#faf9f6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#faf9f6] text-[#111111]">{children}</body>
    </html>
  );
}
