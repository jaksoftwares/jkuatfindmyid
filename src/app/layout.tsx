import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FindMyID – JKUAT Central Lost & Found",
  description:
    "FindMyID is the centralized lost & found system for JKUAT, implemented by JKUSA to support efficient recovery of IDs and official documents.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div className="jk-layout">
          <SiteHeader />
          <main className="jk-main">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
