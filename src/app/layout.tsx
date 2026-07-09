import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { HotmartSalesFunnel } from "@/components/HotmartSalesFunnel";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mega Pack Deluxe — Criativarts",
  description:
    "La colección más exclusiva de Criativarts. Diseños premium con alto valor percibido, curaduría de lujo y acabados sofisticados para elevar tus productos.",
  keywords: [
    "Mega Pack Deluxe",
    "Criativarts",
    "diseños premium",
    "diseños exclusivos",
    "alta resolución",
    "uso comercial",
  ],
  openGraph: {
    title: "Mega Pack Deluxe — Criativarts",
    description:
      "La colección más exclusiva de Criativarts. Diseños premium para quienes buscan sofisticación y alto valor percibido.",
    type: "website",
    locale: "es_LA",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${cormorant.variable} ${outfit.variable}`}>
      <body className="antialiased">
        <HotmartSalesFunnel>{children}</HotmartSalesFunnel>
      </body>
    </html>
  );
}
