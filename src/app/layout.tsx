import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";


const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DeskManager3000",
  description: "A simple desk management app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`bg-white text-black ${openSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
