import type { Metadata } from "next";
import { Sen } from "next/font/google";
import "../styles/globals.css";

export const sen = Sen({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bulldog Barket - The Nationalian Marketplace",
  description: "A secure, peer-to-peer marketplace exclusively for National University students.",
  icons: {
    icon: "/public/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${sen.className} antialiased`}>{children}</body>
    </html>
  );
}
