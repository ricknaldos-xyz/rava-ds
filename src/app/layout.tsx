import type { Metadata } from "next";
import { Golos_Text } from "next/font/google";
import "./globals.css";

const golos = Golos_Text({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-golos",
});

export const metadata: Metadata = {
  title: "RAVA - Liquidation vaults for real world assets",
  description:
    "Asset managers put up first loss capital. That attracts LP deposits. The vault uses that capital to buy RWA tokens at a discount when holders need to exit.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full ${golos.variable}`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
