import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Gledson Nunes | Software Architect & IA",
  description: "Do físico ao digital: Transformando processos em automação e lógica em ritmo.",
  icons: {
    // O "?v=1" engana o navegador e força ele a atualizar o ícone
    icon: "/icon.webp?v=1", 
    apple: "/icon.webp?v=1", 
  },
  openGraph: {
    title: "Gledson Nunes | Portfólio",
    description: "Especialista em Automação, IA e Desenvolvimento Full-stack.",
    url: "https://gledson-nunes.vercel.app",
    siteName: "Gledson Nunes",
    images: [
      {
        url: "/icon.webp",
        width: 800,
        height: 800,
        alt: "Logo Gledson Nunes",
      },
    ],
    locale: "pt-BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#050505] text-white`}
      >
        {children}
      </body>
    </html>
  );
}