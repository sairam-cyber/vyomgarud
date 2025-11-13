import type { Metadata } from "next";
import { Inter, Open_Sans } from 'next/font/google';
import "./globals.css";

// Configure the fonts
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const openSans = Open_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-opensans',
});

export const metadata: Metadata = {
  title: "VyomGarud | Military-Grade UAV Systems",
  description: "Precision Engineering. Advanced Autonomy. Unmatched Reliability.",
  keywords: ["UAV", "Drones", "Military", "Autonomous", "Surveillance"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${openSans.variable} font-sans`}>
      <body>{children}</body>
    </html>
  );
}
