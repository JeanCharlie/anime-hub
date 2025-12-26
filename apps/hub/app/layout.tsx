import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Games Hub - Elige tu Juego",
  description: "Hub de juegos de anime",
  icons: {
    icon: '/icon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

