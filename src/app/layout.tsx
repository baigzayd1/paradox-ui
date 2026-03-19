import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ROLEX ENERGY | Private Release",
  description: "Energy is not consumed. It is regulated.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth antialiased">
      <body className={`${inter.className} bg-black text-white selection:bg-white selection:text-black`}>
        {children}
      </body>
    </html>
  );
}
