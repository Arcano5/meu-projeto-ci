import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meu Projeto CI",
  description: "Projeto de CI/CD com GitHub Actions",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
      </body>
    </html>
  );
}
