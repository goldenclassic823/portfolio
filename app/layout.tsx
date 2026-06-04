import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import ScrollProgress from "@/components/scroll-progress";
import BackToTop from "@/components/back-to-top";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Grace | Software Engineer",
  description:
    "Portfolio of Grace — a Software Engineer specializing in NestJS, Next.js, and PostgreSQL.",
  openGraph: {
    title: "Grace | Software Engineer",
    description:
      "Portfolio of Grace — a Software Engineer specializing in NestJS, Next.js, and PostgreSQL.",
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
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <head />
      <body className="relative bg-background text-foreground">
        <ThemeProvider>
          <div className="noise-overlay" />
          <ScrollProgress />
          <Navbar />
          <main className="min-h-screen animate-fade-in">{children}</main>
          <Footer />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
