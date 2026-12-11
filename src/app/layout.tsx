import { Suspense } from "react";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Rubik } from "next/font/google";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const rubik = Rubik({ subsets: ["latin"], variable: "--font-rubik", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Bean & Byte", template: "%s | Bean & Byte" },
  description: "Bean & Byte, a small coffee shop in Cairo. Coffee, tea, pastries and beans.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} ${rubik.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col overflow-x-clip bg-white">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <Suspense fallback={null}>
          <CartDrawer />
        </Suspense>
      </body>
    </html>
  );
}
