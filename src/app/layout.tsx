import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { NavbarDock } from '@/components/NavbarDock';
import {Footer} from "@/components/ui/footer-section";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Softura Solutions | Soluciones SaaS y Transformación Digital",
  description:
    "Desarrollamos soluciones empresariales escalables, automatización inteligente e integración de IA para acelerar el crecimiento de tu organización.",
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
        <NavbarDock />
        {children}
        <Footer />
      </body>
    </html>
  );
}
