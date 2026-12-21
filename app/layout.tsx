import type { Metadata } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RIZEEWEB — Premium Web Development Startup",
  description:
    "A fast-growing web development startup combining AI-powered front-end engineering with strategic sales. Custom-coded websites built with Next.js for maximum performance.",
  keywords: [
    "web development startup",
    "next.js developer",
    "AI front-end development",
    "premium websites",
    "custom websites",
    "India",
    "Chennai",
  ],
  openGraph: {
    title: "RIZEEWEB — Premium Web Development Startup",
    description:
      "A growing startup building custom-coded websites for ambitious brands. Fast, modern, designed to convert.",
    type: "website",
    url: "https://rizeeweb.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-PW85L3SYLR" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PW85L3SYLR');
          `}
        </Script>
        <SmoothScroll>
          <CustomCursor />
          <Navigation />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
