if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis && !(globalThis as any).localStorage?.getItem) {
  try {
    delete (globalThis as any).localStorage;
  } catch (e) {}
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(portfolioData.meta.url),
  title: portfolioData.meta.title,
  description: portfolioData.meta.description,
  keywords: [
    "atendente de IA no WhatsApp",
    "automação de atendimento",
    "agendamento automático",
    "sistemas sob medida",
    "automação de processos",
    "desenvolvedor full stack",
    "mvdev",
  ],
  authors: [{ name: "Messias Vasconcelos", url: portfolioData.meta.url }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: portfolioData.meta.url,
    siteName: "mvdevfullstack",
    title: portfolioData.meta.title,
    description: portfolioData.meta.description,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "mvdev — Atendente de IA no WhatsApp que responde, agenda e chama sua equipe",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioData.meta.title,
    description: portfolioData.meta.description,
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="!scroll-smooth">
      <body className={`${inter.className} bg-background text-foreground font-sans`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
