import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cormorantGaramond = Cormorant_Garamond({ 
  subsets: ["latin"], 
  weight: ["300", "400", "500", "600", "700"], 
  variable: "--font-cormorant" 
});

export const metadata: Metadata = {
  title: "Sri Abirami Mahal - Luxury Wedding Venues & Event Spaces",
  description: "Book premium venues and rooms for weddings and celebrations. Elegant spaces, modern amenities, and seamless planning — all in one place.",
  keywords: "wedding venue, mahal booking, luxury rooms, event spaces, wedding halls, reception venues",
  authors: [{ name: "Sri Abirami Mahal" }],
  openGraph: {
    title: "Sri Abirami Mahal - Luxury Wedding Venues",
    description: "Book premium venues and rooms for weddings and celebrations.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorantGaramond.variable}`}>
      <body className="font-sans antialiased" style={{ 
        fontFamily: 'Inter, sans-serif',
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale'
      }}>
        <div className="gradient-veil" />
        <div className="relative z-10">
          {children}
        </div>
        <Toaster />
      </body>
    </html>
  );
}
