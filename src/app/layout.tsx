import type { Metadata } from "next";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Bean & Byte", template: "%s | Bean & Byte" },
  description: "Bean & Byte, a small coffee shop. Coffee, tea, pastries and beans.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Header />
        <div className="flex-1">{children}</div>
        <footer className="border-t border-line py-6 text-center text-sm text-roast">
          Bean &amp; Byte · Fresh coffee, made with care.
        </footer>
      </body>
    </html>
  );
}
