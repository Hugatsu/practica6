import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Wanted",
  description: "Carteles de recompensa de One Piece hechos con Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="min-h-screen">
        <header className="bg-red-800 text-amber-100">
          <nav className="max-w-5xl mx-auto flex items-center gap-6 p-4">
            <Link href="/" className="text-2xl font-bold">Wanted</Link>
            <Link href="/personajes" className="hover:underline">Carteles</Link>
            <Link href="/tripulacion" className="hover:underline">Mi tripulación</Link>
          </nav>
        </header>

        <main className="max-w-5xl mx-auto p-4">{children}</main>
      </body>
    </html>
  );
}