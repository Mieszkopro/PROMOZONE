import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PROMOZONE — Dobre okazje. Bez ściemy.",
  description: "Znajduj promocje, kody rabatowe i darmowe oferty. Każda oferta w PROMOZONE ma źródło i datę weryfikacji.",
  metadataBase: new URL("https://promozone-six.vercel.app"),
  openGraph: {
    title: "PROMOZONE — Dobre okazje. Bez ściemy.",
    description: "Promocje i kody rabatowe, które mają potwierdzone źródło.",
    locale: "pl_PL",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}
