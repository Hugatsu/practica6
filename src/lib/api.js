const API_URL = "https://api.api-onepiece.com/v2/characters/en";

export async function getPersonajes() {
  const res = await fetch(API_URL);

  if (!res.ok) {
    throw new Error("No se pudieron cargar los personajes");
  }

  const todos = await res.json();

  return todos.filter((p) => p.crew?.id === 1 && p.bounty);
}

export async function getPersonaje(id){
  const personajes = await getPersonajes();
  return personajes.find((p) => p.id ===Number(id));
}
