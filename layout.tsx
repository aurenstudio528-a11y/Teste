import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BarberFlow — Sua agenda, no ritmo da barbearia",
  description:
    "Organize seus horários e deixe seus clientes agendarem online. Simples, rápido e sem complicação.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
