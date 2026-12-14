import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPersonaje } from "@/lib/api";
import BotonReclutar from "@/components/BotonReclutar";

export default async function CartelPersonaje({ params }) {
  const { id } = await params;
  const personaje = await getPersonaje(id);

  if (!personaje) {
    notFound();
  }

  return (
    <article className="max-w-sm mx-auto bg-amber-50 border-8 border-amber-900 p-6 text-center">
        <h2 className="text-5xl font-black tracking-widest">WANTED</h2>

        <Image
            src={`/posters/${personaje.id}.jpg`}
            alt={personaje.name}
            width={300}
            height={400}
            className="w-full h-auto my-4 border-4 border-amber-900"
        />

        <p className="text-2xl font-bold uppercase">{personaje.name}</p>
        <p className="text-xl my-2">฿ {personaje.bounty}</p>

        <ul className="text-left mt-4 space-y-1">
            <li><b>Rol:</b> {personaje.job}</li>
            <li><b>Edad:</b> {personaje.age.replace("ans", "años")}</li>
            <li><b>Altura:</b> {personaje.size}</li>
            <li><b>Fruta del diablo:</b> {personaje.fruit ? personaje.fruit.roman_name : "Ninguna"}</li>
        </ul>

        <BotonReclutar id={personaje.id} name={personaje.name}/>

        <Link href="/personajes" className="inline-block mt-6 underline">
            ← Volver a los carteles
        </Link>
    </article>
  );
}