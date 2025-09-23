import type React from "react";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Suspense } from "react";
import "./globals.css";
import { Inter, Roboto_Mono } from "next/font/google";
// Add favicon for icon+text.png

export const metadata: Metadata = {
  title: "FitNaija+ | Your Health. Your Naija Way.",
  description:
    "The first health and fitness app built specifically for Nigerians. Track your health with local foods, get personalized workouts, and earn rewards - all offline-first and culturally relevant.",
};

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-roboto-mono",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/icon+text.png" type="image/png" />
      </head>
      <body
        className={`font-sans ${inter.variable} ${robotoMono.variable} antialiased`}
      >
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  );
}
