import type { Metadata, Viewport } from "next";
import { Archivo, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import "./hero.css";
import "./builder.css";
import { BookingProvider } from "@/components/site/booking";
import { Footer } from "@/components/site/footer";
import { MobileBar } from "@/components/site/mobile-bar";
import { Nav } from "@/components/site/nav";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });

export const metadata: Metadata = { title: "Kobe's Details" };
export const viewport: Viewport = { themeColor: "#15120F", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${archivo.variable} ${hanken.variable}`}>
      <body>
        <a href="#main" className="btn btn-gold sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to the page
        </a>
        <BookingProvider>
          <Nav />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <MobileBar />
        </BookingProvider>
      </body>
    </html>
  );
}
