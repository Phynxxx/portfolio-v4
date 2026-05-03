import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

export const metadata: Metadata = {
  title: "Syamantak Pyne | Full Stack Engineer",
  description:
    "Portfolio of Syamantak Pyne, a full-stack engineer and product-focused builder working across AI systems, web apps, and Flutter products.",
  metadataBase: new URL("https://github.com/Phynxxx"),
  openGraph: {
    title: "Syamantak Pyne | Full Stack Engineer",
    description:
      "AI product developer, system builder, and CSE student building practical digital products.",
    url: "https://github.com/Phynxxx",
    siteName: "Syamantak Pyne Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-bg text-text-primary font-body">
        {children}
      </body>
    </html>
  );
}
