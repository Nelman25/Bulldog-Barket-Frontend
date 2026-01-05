import type { Metadata } from "next";
import { Sen } from "next/font/google";
import { Toaster } from "../components/ui/sonner";
import "../styles/globals.css";

export const sen = Sen({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Bulldog Barket",
    default: "Bulldog Barket - The Nationalian Marketplace",
  },
  description: "A secure, peer-to-peer marketplace exclusively for National University students.",
  icons: {
    icon: "/publicfavicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${sen.className} antialiased`}>
        <main>{children}</main>
        <Toaster />
      </body>
    </html>
  );
}
