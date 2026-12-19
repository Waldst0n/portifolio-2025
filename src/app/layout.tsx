import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "./components/header";
import { ThemeProvider } from "./components/themeProvider";
import { siteUrl } from "./utils/site";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// Dados estruturados (schema.org) para o Google associar nome, cargo e perfis
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Waldston Santana",
  url: siteUrl,
  image: "https://avatars.githubusercontent.com/u/123845800?v=4",
  jobTitle: "Analista de Desenvolvimento de Sistemas",
  knowsAbout: [
    "React",
    "React Native",
    "Next.js",
    "Node.js",
    "TypeScript",
    "PostgreSQL",
  ],
  sameAs: [
    "https://www.linkedin.com/in/waldston-santana/",
    "https://github.com/Waldst0n",
    "https://instagram.com/waldstonsantana",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Waldston Santana · Analista de Desenvolvimento de Sistemas",
    template: "%s · Waldston Santana",
  },
  description:
    "Portfólio de Waldston Santana, Analista de Desenvolvimento de Sistemas e desenvolvedor full stack: Node.js (NestJS e AdonisJS), TypeScript, React, Next.js e React Native.",
  keywords: [
    "Waldston Santana",
    "Analista de Desenvolvimento de Sistemas",
    "Desenvolvedor Full Stack",
    "NestJS",
    "AdonisJS",
    "React",
    "React Native",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Portfólio",
  ],
  authors: [{ name: "Waldston Santana", url: "https://github.com/Waldst0n" }],
  creator: "Waldston Santana",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    title: "Waldston Santana · Analista de Desenvolvimento de Sistemas",
    description:
      "Analista de Desenvolvimento de Sistemas e desenvolvedor full stack. Construo produtos de ponta a ponta com Node.js, TypeScript, React, Next.js e React Native.",
    siteName: "Portfólio de Waldston Santana",
  },
  robots: { index: true, follow: true },
  twitter: {
    card: "summary_large_image",
    title: "Waldston Santana · Analista de Desenvolvimento de Sistemas",
    description:
      "Analista de Desenvolvimento de Sistemas: Node.js, TypeScript, React, Next.js e React Native.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${poppins.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
