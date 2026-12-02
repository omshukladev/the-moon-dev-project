import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-lunar-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Moon Devs Studio — Release Page",
  description: "Short film and music single releases from The Moon Devs Studio.",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`dark ${display.variable} ${body.variable} ${mono.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#09090B] text-[#FAFAFA] font-body antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
