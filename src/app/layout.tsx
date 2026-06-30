import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Meridian — Find your meridian.",
  description:
    "Meridian is a marketing agency that takes ambitious brands to their highest point. Strategy, brand, performance, and digital — aligned on one line.",
  metadataBase: new URL("https://meridian.agency"),
  openGraph: {
    title: "Meridian — Find your meridian.",
    description:
      "We take ambitious brands to their highest point. Strategy, brand, performance, and digital — aligned on one line.",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ink text-parchment">
        {children}
      </body>
    </html>
  );
}
