import type { Metadata } from "next";
import Image from "next/image";
import Link from "../_ui/Enlace";
import { IDEARIO } from "../_contenido/ideario";
import { metadataDe } from "../_contenido/rutas";
import Portada from "../_ui/Portada";

/**
 * La misma fotografia que encabeza cada pagina de pilar.
 *
 * Deliberado: la miniatura de la tarjeta anticipa lo que se vera al entrar, en
 * vez de ser una imagen decorativa sin relacion. Debe seguir el mismo orden
 * que PORTADAS_PILAR en ideario/[pilar]/page.tsx.
 */
const MINIATURAS = [
  "/peru/sierra.jpg",
  "/peru/andes.jpg",
  "/peru/campo.jpg",
  "/peru/costa.jpg",
  "/peru/turismo.jpg",
  "/portadas/ideario.jpg",
];

export const metadata: Metadata = metadataDe("/ideario");

export default function IdearioIndice() {
  return (
    <div className="flex-1 bg-white">
      <Portada
        path="/ideario"
        src="/portadas/ideario.jpg"
        titulo="Seis pilares, una sola convicción"
        entradilla="Somos una organización humanista teísta, democrática participativa, concertadora y fraterna. Esto es lo que nos sostiene."
      />

      {/* Mosaico a sangre: cada pilar con la foto de la página a la que lleva. */}
      <ul className="grid bg-grafito sm:grid-cols-2">
        {IDEARIO.map((p, i) => (
          <li key={p.slug}>
            <Link
              href={`/ideario/${p.slug}`}
              className="velo group relative isolate flex h-full min-h-80 flex-col justify-end overflow-hidden px-6 pt-32 pb-8 text-white focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-white sm:min-h-[26rem] sm:px-10 sm:pb-12"
            >
              {/* Decorativa: el nombre del pilar está en el <h2>. */}
              <Image
                src={MINIATURAS[i % MINIATURAS.length]}
                alt=""
                width={1280}
                height={853}
                sizes="(min-width: 640px) 50vw, 100vw"
                className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <h2 className="font-serif text-3xl leading-[1.08] font-semibold tracking-tight text-balance underline-offset-8 group-hover:underline sm:text-4xl">
                {p.nombre}
              </h2>
              <span className="mt-3 max-w-md text-lg">{p.sumario}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
