import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: 'STEYG Agency',
    template: '%s | STEYG Agency',
  },
  description: "Show Them Everything You Got",
  keywords: ['STEYG', 'Agency', 'Marketing', 'Digital', 'Profile'],
  openGraph: {
    title: 'STEYG Agency',
    description: 'Show Them Everything You Got',
    url: 'https://steyg.agency', // Replace with your actual domain
    siteName: 'STEYG Agency',
    images: [
      {
        url: '/og-image.png', // You should create this image
        width: 1200,
        height: 630,
      },
    ],
    locale: 'vi_VN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
