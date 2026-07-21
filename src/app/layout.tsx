import type { Metadata } from "next";
import { Inter, Playfair_Display, Caveat } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const caveat = Caveat({ subsets: ["latin"], weight: "500", variable: "--font-caveat" });

export const metadata: Metadata = {
  title: "Abhishek Chaurasia | Full Stack Developer Portfolio",
  description: "Personal portfolio of Abhishek Chaurasia, showcasing full-stack web development projects, UI/UX designs, and technical skills.",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.svg", type: "image/svg+xml" }
    ],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} ${caveat.variable} font-sans bg-[#050505] text-white`}>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
