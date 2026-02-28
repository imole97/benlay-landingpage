import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "BENLAYGroup B-ITSL | Benlay Softlogic - Digital Solutions",
  description:
    "Formerly Benlay Infotech. BENLAYGroup B-ITSL delivers trusted expertise in IT consulting, education, hardware solutions, and multimedia services. Welcome to a new era of digital solutions.",
  keywords: [
    "Benlay Softlogic",
    "BENLAYGroup",
    "B-ITSL",
    "IT Consulting",
    "Software Solutions",
    "Lagos Nigeria",
  ],
  openGraph: {
    title: "BENLAYGroup B-ITSL | Benlay Softlogic",
    description:
      "Same trusted expertise, a new era of digital solutions. IT Consulting, Education, Hardware & Multimedia Solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Header />
        {children}
      </body>
    </html>
  );
}
