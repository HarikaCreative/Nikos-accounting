import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "Nikos & Co Accounting - Professional Services in Souda, Crete",
  description: "Professional accounting services in Souda, Crete. Tax preparation, bookkeeping, payroll, and financial consulting.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <LanguageProvider>
          <Navigation />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
