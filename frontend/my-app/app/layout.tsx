import type { Metadata } from "next";
import { Nunito_Sans, Oswald } from "next/font/google";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import "./globals.css";

// Oswald matches the Gateway's display type. The Gateway's body font is
// Avenir Next; it's used when installed, with Nunito Sans as the close web fallback.
const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const body = Nunito_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BAEN Community",
  description: "Profile creator for BAEN alumni and students",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
