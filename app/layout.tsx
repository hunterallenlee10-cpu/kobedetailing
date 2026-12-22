import type { Metadata, Viewport } from "next";
import { Archivo, Hanken_Grotesk } from "next/font/google";
import { preload } from "react-dom";
import "./globals.css";
import "./hero.css";
import "./builder.css";
import { Analytics } from "@vercel/analytics/next";
import { BookingProvider } from "@/components/site/booking";
import { Footer } from "@/components/site/footer";
import { MobileBar } from "@/components/site/mobile-bar";
import { Nav } from "@/components/site/nav";
import { business } from "@/lib/business";
import { isLive, siteUrl } from "@/lib/site";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: business.name,
  applicationName: business.name,
  // Demo mode stays out of search. Each page repeats this with its own details.
  robots: { index: isLive, follow: isLive },
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: "#15120F", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  // Every page opens on the carpet, and the browser would otherwise only find it after the styles.
  preload("/images/ui/carpet-dark.webp", { as: "image", fetchPriority: "high" });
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
        {/* The script only exists on Vercel, so it is left out everywhere else. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
