import { Montserrat, Russo_One } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import ScrollToTop from "@/components/common/ScrollToTop";
import Footer from "@/components/layout/Footer";

import type { Metadata } from 'next'

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://codetechjr.com.br'

  export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),

    title: {
      default: 'Code Tech Jr',
      template: '%s | Code Tech Jr',
    },

    description:
      'Empresa júnior de Computação da UNESP Bauru especializada em sites, sistemas, protótipos e consultoria tecnológica.',

    applicationName: 'Code Tech Jr',

    alternates: {
      canonical: '/',
    },

    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      url: '/',
      siteName: 'Code Tech Jr',
      title: 'Code Tech Jr | Soluções digitais para o seu negócio',
      description:
        'Desenvolvimento de sites, sistemas, protótipos e consultoria tecnológica por estudantes da UNESP Bauru.',
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: 'Code Tech Jr - Empresa júnior de Computação da UNESP Bauru',
        },
      ],
    },

    twitter: {
      card: 'summary_large_image',
      title: 'Code Tech Jr | Soluções digitais para o seu negócio',
      description:
        'Sites, sistemas, protótipos e consultoria tecnológica para empresas e projetos.',
      images: ['/og-image.png'],
    },

    icons: {
      icon: '/favicon.png',
      apple: '/favicon.png',
    },

    robots: {
      index: true,
      follow: true,
    },
  }


const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

const russoOne = Russo_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-russo-one",
  display: "swap",
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
    >
      <body className={`${montserrat.variable} ${russoOne.variable}`}>
        <Header/>
        {children}
        <Footer/>
        <ScrollToTop />
        </body>
    </html>
  );
}
