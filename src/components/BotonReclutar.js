"use client";

import { useState } from "react";

export default function BotonReclutar({ id, name }) {
  const [mensaje, setMensaje] = useState("");

  async function reclutar() {
    const res = await fetch("/api/tripulacion", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, name }),
    });

    if (res.status === 201) {
      setMensaje("¡Reclutado! 🏴‍☠️");
    } else if (res.status === 409) {
      setMensaje("Ya está en tu tripulación");
    } else {
      setMensaje("No se pudo reclutar");
    }
  }

  return (
    <div className="mt-6">
      <button
        onClick={reclutar}
        className="bg-red-800 text-amber-100 px-4 py-2 rounded-lg hover:bg-red-700"
      >
        Reclutar
      </button>
      {mensaje && <p className="mt-2 font-bold">{mensaje}</p>}
    </div>
  );
}