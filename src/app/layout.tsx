import type { Metadata, Viewport } from "next";
import "@fontsource-variable/literata";
import "@fontsource-variable/hanken-grotesk";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";

export const metadata: Metadata = {
  metadataBase: new URL("https://montessori-laren.luukvandijk.com"),
  title: {
    default: "Larense Montessorischool | Montessori basisschool in Laren",
    template: "%s | Larense Montessorischool",
  },
  description:
    "Moderne montessori basisschool aan De Leemkuil in Laren, sinds 1903. Kom kennismaken en plan direct een kennismakingsochtend.",
  openGraph: {
    title: "Larense Montessorischool",
    description: "Ontdek je mogelijkheden. Montessori basisschool in Laren sinds 1903.",
    images: ["/img/ingang.webp"],
    locale: "nl_NL",
  },
  // Concept only: keep it out of search engines.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#2a2b64" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nl">
      <body className="pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-full focus:bg-blue focus:px-4 focus:py-2 focus:text-white"
        >
          Naar de inhoud
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}
