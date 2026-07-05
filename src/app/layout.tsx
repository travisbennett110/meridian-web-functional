import type { Metadata } from "next";
import {
  Anton,
  Archivo,
  Geist,
  Geist_Mono,
  Permanent_Marker,
} from "next/font/google";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["700", "900"],
  style: ["normal", "italic"],
});

const marker = Permanent_Marker({
  variable: "--font-marker-face",
  subsets: ["latin"],
  weight: "400",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Meridian — Wake up to qualified leads",
  description:
    "Meridian is a full-service branding and marketing agency for real estate operators. Social, paid ads, email, YouTube, and short-form — strategy-led and produced in-house.",
  metadataBase: new URL("https://meridian.agency"),
  openGraph: {
    title: "Meridian — Wake up to qualified leads",
    description:
      "Full-service branding and marketing for real estate operators ready to scale.",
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
      className={`${anton.variable} ${archivo.variable} ${marker.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        {children}
      </body>
    </html>
  );
}
