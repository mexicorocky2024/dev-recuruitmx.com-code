import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RecruitMX — AI Recruiting for Mexico",
  description: "WhatsApp screening, CV parsing, auto-scheduling. Hire 60% faster.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
