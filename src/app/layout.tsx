import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SidebarNav from "@/components/SidebarNav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EroticShop",
  description: "Интернет‑магазин товаров для взрослых",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Боковой navbar */}
        <SidebarNav />

        {/* Основной контент — адаптивный отступ */}
        <main className="min-h-screen bg-zinc-50 dark:bg-black transition-all duration-300 lg:ml-64">
          {children}
        </main>
      </body>
    </html>
  );
}
