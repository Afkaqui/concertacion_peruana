import Image from "next/image";
import Link from "./_ui/Enlace";

/**
 * Portada «Territorio»: un corte del Perú de oeste a este, a pantalla completa.
 *
 * Cada escena se queda fija y la siguiente la cubre; abajo se dibuja el perfil
 * del terreno. Todo es `position: sticky` y CSS (globals.css, `.recorrido`): no
 * descarga ni ejecuta JavaScript.
 *
 * SOLO FOTOS TOMADAS EN PERÚ, con ubicación comprobada en Commons. La última es
 * la confluencia real del Tambo y el Urubamba: dos ríos que se hacen uno.
 *
 * Los títulos de las escenas son propuesta de diseño, no cita del Ideario.
 */
const ESCENAS = [
  {
    foto: "campo",
    titulo: "Del valle, la agricultura",
    texto:
      "Partimos de nuestra realidad y de nuestras potencialidades: una economía al servicio de la persona.",
  },
  {
    foto: "sierra",
    titulo: "De la sierra, la diversidad",
    texto:
      "Somos un país de todas las sangres y todas las culturas. Esa diversidad es nuestra mayor riqueza.",
  },
  {
    foto: "aereo-cordillera",
    titulo: "Desde lo alto, un solo Perú",
    texto: "Diverso y fraterno: la peruanidad como suma de identidades.",
  },
  {
    foto: "selva",
    titulo: "En la selva, los ríos se juntan",
    texto:
      "Concertar es ponernos de acuerdo: la confluencia de diferencias en torno al bien común.",
  },
];

// Sube desde el mar, corona en la cordillera y baja al llano amazónico.
const PERFIL =
  "M0 98 L110 94 L190 84 L250 88 L320 66 L380 74 L450 46 L500 56 L560 24 L610 38 L670 8 L720 30 L760 22 L820 62 L880 74 L940 90 L1000 92";

function Foto({ nombre, primera = false }: { nombre: string; primera?: boolean }) {
  return (
    <Image
      src={`/peru/${nombre}.jpg`}
      alt=""
      width={1800}
      height={1200}
      /* En vertical la foto se recorta y en rigor haría falta el triple de
         ancho; bajo el velo no se aprecia y ahorra más de la mitad de datos. */
      sizes="(max-aspect-ratio: 1/1) 115vw, 100vw"
      priority={primera}
      className="escena-foto"
    />
  );
}

export default function Recorrido() {
  return (
    <div className="recorrido">
      <section className="escena">
        <Foto nombre="costa" primera />
        <div className="escena-texto">
          {/* El nombre va dentro del h1: es la señal que lee Google para el
              nombre de sitio (ver DatosEstructurados). */}
          <h1>
            <span className="mb-4 block font-sans text-base font-semibold tracking-normal sm:text-lg">
              Concertación Peruana
            </span>
            Un Perú para todos, que se construye unidos.
          </h1>
          <p>
            Somos una organización humanista teísta, democrática participativa,
            concertadora y fraterna, comprometida con un cambio generacional de
            pensamiento y acción.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/ideario"
              className="inline-flex min-h-12 items-center rounded-full bg-white px-7 font-semibold text-verde-profundo transition-colors hover:bg-verde-claro focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-grafito focus-visible:outline-none"
            >
              Conoce nuestro Ideario
            </Link>
            <Link
              href="/partido"
              className="inline-flex min-h-12 items-center rounded-full border border-white/70 px-7 font-semibold transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              El Partido
            </Link>
          </div>
        </div>
      </section>

      {ESCENAS.map((e) => (
        <section key={e.foto} className="escena">
          <Foto nombre={e.foto} />
          <div className="escena-texto">
            <h2>{e.titulo}</h2>
            <p>{e.texto}</p>
          </div>
        </section>
      ))}

      <div className="perfil" aria-hidden="true">
        <svg viewBox="0 0 1000 104" preserveAspectRatio="none" className="opacity-35">
          <path d={PERFIL} />
        </svg>
        <svg viewBox="0 0 1000 104" preserveAspectRatio="none" className="perfil-avance">
          <path d={PERFIL} />
        </svg>
      </div>
    </div>
  );
}
