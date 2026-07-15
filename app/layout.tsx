import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Tigre Intelligence",
  description:
    "Sistema inteligente para consulta, análise e gerenciamento de ocorrências criminais.",

  keywords: [
    "Tigre Intelligence",
    "Banco de Dados",
    "Crimes",
    "Investigação",
    "Dashboard",
    "Segurança Pública",
    "IA",
  ],

  authors: [
    {
      name: "Equipe Tigre",
    },
  ],

  icons: {
    icon: "/logo.ico",
    shortcut: "/logo.ico",
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#111827",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`dark ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}

        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}