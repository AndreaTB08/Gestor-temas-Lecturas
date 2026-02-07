"use client";

import { TemasProvider } from "../context/TemasContext";
import "./globals.css";

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <TemasProvider>{children}</TemasProvider>
      </body>
    </html>
  );
}