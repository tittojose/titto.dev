import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Titto Jose | Senior Android Engineer",
  description:
    "Senior Android engineer with 10+ years building large-scale, real-time consumer mobile platforms including Careem Captain and GoJek Driver.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-navy text-slate leading-relaxed">
        {children}
      </body>
    </html>
  );
}
