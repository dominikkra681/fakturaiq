import type { Metadata } from "next";
import { Instrument_Serif, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Filar — Inteligentna warstwa nad KSeF",
  description:
    "Monitoring, alerty i analityka dla 2,8 mln firm w KSeF. Działa obok Twojego programu do faktur. Zero stresu, zero kar.",
  keywords: ["KSeF", "faktury", "analityka", "alerty", "Biała Lista VAT", "JPK"],
  openGraph: {
    title: "Filar — Inteligentna warstwa nad KSeF",
    description: "Monitoring, alerty i analityka dla firm w KSeF.",
    locale: "pl_PL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className={`${instrumentSerif.variable} ${plexSans.variable} ${plexMono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
