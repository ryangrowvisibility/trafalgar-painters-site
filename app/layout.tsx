import type { Metadata } from "next";
import { Source_Serif_4, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const sourceSerif = Source_Serif_4({
  variable: "--font-display",
  weight: ["300", "400", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const hankenBody = Hanken_Grotesk({
  variable: "--font-body",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Trafalgar Painters | Oakville Painter Quiara",
  description:
    "Trafalgar Painters — Oakville's trusted residential painter. Interior and exterior painting by Quiara. Closes 8pm. Call 416-220-4237.",
  openGraph: {
    title: "Trafalgar Painters | Oakville Painter Quiara",
    description:
      "Hands-on residential painting in Oakville. Amazing to work with, every time. Call 416-220-4237.",
    type: "website",
    images: ["/images/photo1.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${sourceSerif.variable} ${hankenBody.variable} antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
