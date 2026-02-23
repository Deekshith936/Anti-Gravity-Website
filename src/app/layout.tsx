import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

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
  title: {
    default: "Nayana Tours and Travels | Premium Cab Services in Bangalore",
    template: "%s | Nayana Tours and Travels",
  },
  description:
    "Premium cab & travel operator in Bangalore with 15+ years of excellence. Book outstation cabs, local rides, and corporate transport. South India's most trusted travel partner.",
  keywords: [
    "Bangalore cab service",
    "outstation cabs Bangalore",
    "premium travel Bangalore",
    "Nayana Tours",
    "corporate cab Bangalore",
    "Mysore cab",
    "Coorg cab",
    "South India travel",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Nayana Tours and Travels",
    title: "Nayana Tours and Travels | Premium Cab Services in Bangalore",
    description:
      "Premium cab & travel operator with 15+ years of trusted excellence in Bangalore.",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
