import Link from "next/link";

export default function Home() {
  return (
    <section className="text-center py-16">
      <h1 className="text-5xl font-bold mb-4">WANTED</h1>
      <p className="mb-8">Consulta los carteles de recompensa y recluta a tu tripulación.</p>
      <Link href="/personajes" className="bg-red-800 text-amber-100 px-6 py-3 rounded-lg">
        Ver carteles
      </Link>
    </section>
  );
}