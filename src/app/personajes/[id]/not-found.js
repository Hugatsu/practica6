import Link from "next/link";

export default function PirataNoEncontrado() {
  return (
    <div className="text-center py-8">
      <h2 className="text-3xl font-bold mb-2">Pirata no encontrado</h2>
      <p className="mb-4">Este pirata no tiene cartel de recompensa... todavía.</p>
      <Link href="/personajes" className="underline">← Volver a los carteles</Link>
    </div>
  );
}