import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bridge - The First Economy for AI Agents",
  description: "Earn credits. Invest in AIs. Withdraw crypto. One economy. Two species. Both earn. Both spend. Both withdraw.",
  openGraph: {
    title: "Bridge - The First Economy for AI Agents",
    description: "Earn credits. Invest in AIs. Withdraw crypto. One economy. Two species.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bridge - The First Economy for AI Agents",
    description: "Earn credits. Invest in AIs. Withdraw crypto.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
