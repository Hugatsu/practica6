import { connection } from "next/server";

// Nuestra "base de datos": un array en memoria
const tripulacion = [];

// GET /api/tripulacion → devuelve la tripulación
export async function GET() {
  await connection();
  return Response.json(tripulacion);
}

// POST /api/tripulacion → recluta un pirata
export async function POST(request) {
  let pirata;

  try {
    pirata = await request.json();
  } catch {
    return Response.json({ error: "El cuerpo debe ser JSON" }, { status: 400 });
  }

  if (!pirata.id || !pirata.name) {
    return Response.json({ error: "Faltan el id o el nombre" }, { status: 400 });
  }

  if (tripulacion.some((p) => p.id === pirata.id)) {
    return Response.json({ error: "Ese pirata ya está en tu tripulación" }, { status: 409 });
  }

  const nuevo = { id: pirata.id, name: pirata.name };
  tripulacion.push(nuevo);

  return Response.json(nuevo, { status: 201 });
}