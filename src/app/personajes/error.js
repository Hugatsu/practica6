"use client";

import Link from "next/link";

export default function ErrorPersonajes() {
  return (
    <div className="text-center py-8">
      <h2 className="text-3xl font-bold mb-2">¡Tormenta en el Grand Line! ⛈️</h2>
      <p className="mb-4">No hemos podido cargar los carteles. Inténtalo de nuevo más tarde.</p>
      <Link href="/" className="underline">← Volver al inicio</Link>
    </div>
  );
}