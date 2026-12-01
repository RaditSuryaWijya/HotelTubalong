import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hotel Tubalong Syariah Taliwang | Direct Booking Resmi",
  description:
    "Pesan langsung Hotel Tubalong Syariah Taliwang di Jl. Jend. Sudirman No. 111, Sumbawa Barat. Tarif terbaik tanpa biaya aplikasi, gratis sarapan diantar ke kamar, WiFi, AC, dan lokasi strategis.",
  keywords: [
    "Hotel Tubalong Syariah",
    "Hotel Taliwang",
    "Hotel Sumbawa Barat",
    "Hotel Syariah Taliwang",
    "Direct Booking Hotel Tubalong",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-ivory text-charcoal antialiased selection:bg-emerald-deep selection:text-white">
        {children}
      </body>
    </html>
  );
}
