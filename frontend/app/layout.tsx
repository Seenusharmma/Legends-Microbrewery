import type { Metadata } from "next";
import { Playwrite_GB_S, Montserrat } from "next/font/google";
import "./globals.css";

const playwrite = Playwrite_GB_S({
  variable: "--font-playwrite",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Legends Microbrewery",
  description: "Share your feedback with Legends Microbrewery",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playwrite.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
