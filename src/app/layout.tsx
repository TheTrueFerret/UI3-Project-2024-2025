import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";
import axios from "axios";
import SecurityContextProvider from "@/context/SecurityContextProvider";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DeskManager3000",
  description: "A simple desk management app",
};

axios.defaults.baseURL = process.env.NEXT_PUBLIC_JSON_BACKEND_URL;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <SecurityContextProvider>
        <body
          className={`bg-white text-black ${openSans.variable} antialiased`}
        >
          {children}
        </body>
      </SecurityContextProvider>
    </html>
  );
}
