import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Torre Anime - Juego Multiplayer",
  description: "Juego de personajes de anime para dos jugadores",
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
