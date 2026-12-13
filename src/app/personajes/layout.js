export default function PersonajesLayout({ children }) {
  return (
    <section>
      <h1 className="text-3xl font-bold mb-2">Carteles de recompensa</h1>
      <p className="mb-6">Los piratas más buscados del mundo.</p>
      {children}
    </section>
  );
}