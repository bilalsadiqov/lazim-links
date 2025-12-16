import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Lazım - Xidmətləri sizə gətirdik!",
  description: "LazımApp - Baku's All-in-One Service Marketplace. Connect with trusted local service providers for home care, cleaning, tutoring, and more.",
  keywords: "Lazım, LazımApp, Baku services, service marketplace, Azerbaijan",
  openGraph: {
    title: "Lazım - Xidmətləri sizə gətirdik!",
    description: "Download LazımApp and discover extraordinary services in Baku!",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="az">
      <body className={`${poppins.variable} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
