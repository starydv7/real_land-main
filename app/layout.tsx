import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Real Land — Explore Uttar Pradesh",
  description:
    "A cinematic 3D interactive map of Lucknow, Ayodhya, Bareilly and Ghaziabad — Real Land's premier UP destinations.",
  keywords: "Lucknow, Ayodhya, Bareilly, Ghaziabad, Uttar Pradesh, Real Estate, India",
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
