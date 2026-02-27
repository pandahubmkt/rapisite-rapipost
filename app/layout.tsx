import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RapiPost | Automação de Posts para Instagram com IA",
  description: "Crie posts estáticos e carrosséis para Instagram de forma 100% automatizada. Otimize seu tempo e escale sua presença digital com inteligência artificial.",
  keywords: ["automação instagram", "post com ia", "carrossel instagram ia", "marketing digital automatizado"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
