import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fabrizio Pascual | Frontend Developer",
  description: "Frontend Developer especializado en Next.js, React y TypeScript. Portafolio profesional con proyectos y experiencia.",
  keywords: "Frontend Developer, Next.js, React, TypeScript, JavaScript, Tailwind CSS, Web Development",
  authors: [{ name: "Fabrizio Pascual" }],
  openGraph: {
    title: "Fabrizio Pascual | Frontend Developer",
    description: "Frontend Developer especializado en Next.js, React y TypeScript",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
