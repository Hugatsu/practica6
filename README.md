NEXT.JS - WANTED
Hugo Aparicio Guillén 
3º INSO C

## Descripción

Es una aplicación de temática de One Piece hecha con Next.js 16 (App Router), JavaScript y Tailwind.
Muestra los carteles de recompensa de los protagonistas y permite reclutarlos en tu propia tripulación.
Los datos de los personajes vienen de una API externa y la tripulación se guarda en una API propia hecha con un Route Handler.

Para arrancarlo: `npm install` y después `npm run dev`, y abrir http://localhost:3000


## Funcionalidades

 - Lista de carteles en `/personajes`, con los datos pedidos a la API externa desde el servidor.
 - Cartel de cada personaje en la ruta dinámica `/personajes/[id]`, con página propia si no existe (`notFound()`).
 - Pantalla de carga (`loading.js`) y página de error (`error.js`) si la API falla.
 - API propia en `/api/tripulacion`: GET devuelve la tripulación y POST recluta un pirata (201, 400 o 409).
 - Botón "Reclutar" en cada cartel y página `/tripulacion` con los piratas reclutados.


## Estructura

En `public/posters` están las fotos de los carteles, nombradas con el id de cada personaje.

En `src/app` están las rutas: el layout raíz con la barra de navegación, la portada, `personajes` (con su layout anidado, `loading.js`, `error.js` y la ruta dinámica `[id]`), `tripulacion` y la API en `api/tripulacion/route.js`.

Fuera de `app` están `lib/api.js`, con las funciones que piden los datos a la API externa, y `components/BotonReclutar.js`.

Todo es Server Component menos el botón de reclutar y la página de tripulación (tienen interactividad y estado) y `error.js` (Next obliga a que sea de cliente).


## Uso de IA

He usado Claude como apoyo durante toda la práctica:

 - Para organizarme: dividir la entrega en pasos pequeños a partir de la rúbrica y de los apuntes de la asignatura.
 - Para entender: explicaciones de cómo funciona cada parte por dentro para poder defenderlo.
 - Para corregir: revisar mi código paso a paso y señalar errores.


## Autopsia

1. Mostrar solo los 10 Sombreros de Paja con recompensa: Descarté mostrar los 786 personajes de la API porque la página se haría enorme y muchos no tienen recompensa, así que no tendría sentido hacerles un cartel.

2. Usar una API externa para los personajes: Descarté usar json-server con mi propio JSON, como en la práctica 4, porque así no habría un fetch real en el servidor. Además, Next ya me deja crear mi propia API con un Route Handler sin tener que arrancar otro servidor.

3. Guardar la tripulación en un array en memoria: Descarté usar una base de datos porque complicaba mucho el proyecto para lo que pedía la práctica. La desventaja es que los datos se pierden al reiniciar el servidor.

5. Reutilizar las fotos de la práctica 4: Descarté dejar los carteles sin imagen porque la API no trae fotos de los personajes, y con las fotos el cartel "WANTED" queda mucho mejor.