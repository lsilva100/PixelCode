import type { Metadata, Viewport } from "next";
import { Silkscreen, Space_Grotesk } from "next/font/google";
import "./globals.css";

// Fonte principal (títulos e textos)
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Fonte pixel, só para detalhes (conversa com a logo)
const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-pixel",
  display: "swap",
});

const title = "PixelCode | Site em obras";
const description =
  "O site da PixelCode está em construção. Enquanto isso, acompanhe os bastidores no Instagram @pixelcode.com.br.";

export const metadata: Metadata = {
  // TODO: confirmar o domínio final (usado para montar a URL absoluta da imagem de compartilhamento)
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://pixelcode.com.br",
  ),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "PixelCode",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "PixelCode: site em obras",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0C",
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: Readonly<RootLayoutProps>) {
  return (
    <html
      lang="pt-BR"
      className={`${spaceGrotesk.variable} ${silkscreen.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
