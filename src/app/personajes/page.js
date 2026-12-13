import Link from "next/link";
import { getPersonajes } from "@/lib/api";

export default async function Personajes() {
  const personajes = await getPersonajes();

  return (
    <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {personajes.map((p) => (
        <li key={p.id}>
          <Link
            href={`/personajes/${p.id}`}
            className="block bg-amber-50 border-4 border-amber-900 p-4 text-center hover:scale-105 transition"
          >
            <p className="font-bold">{p.name}</p>
            <p className="text-sm">{p.bounty} ฿</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}