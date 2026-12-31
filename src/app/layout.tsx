import type { Metadata } from "next";
import { Figtree, Gabarito } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const gabarito = Gabarito({
  variable: "--font-gabarito",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const description =
  "Empresa de tecnologia e consultoria que conecta talentos com vivência migratória a empresas no Rio Grande do Sul.";

export const metadata: Metadata = {
  title: {
    default: "Elosu — Talentos plurais, resultado real",
    template: "%s · Elosu",
  },
  description,
  keywords: [
    "talentos plurais",
    "recrutamento",
    "mediação intercultural",
    "ESG",
    "diversidade",
    "Rio Grande do Sul",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Elosu",
    title: "Elosu — Talentos plurais, resultado real",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Elosu — Talentos plurais, resultado real",
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${figtree.variable} ${gabarito.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">
        {children}
      </body>
    </html>
  );
}
