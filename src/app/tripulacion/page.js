"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Tripulacion() {
  const [tripulacion, setTripulacion] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch("/api/tripulacion")
      .then((res) => res.json())
      .then((datos) => {
        setTripulacion(datos);
        setCargando(false);
      });
  }, []);

  if (cargando) {
    return <p>Cargando tripulación...</p>;
  }

  return (
    <section>
      <h1 className="text-3xl font-bold mb-4">Mi tripulación</h1>

      {tripulacion.length === 0 ? (
        <p>
          Todavía no has reclutado a nadie.{" "}
          <Link href="/personajes" className="underline">Ve a los carteles</Link>
        </p>
      ) : (
        <ul className="space-y-2">
          {tripulacion.map((p) => (
            <li key={p.id} className="bg-amber-50 border-2 border-amber-900 p-3">
              <Link href={`/personajes/${p.id}`} className="font-bold">
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}