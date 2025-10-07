import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Informe de Progreso",
  description: "Presentación en formato web"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
