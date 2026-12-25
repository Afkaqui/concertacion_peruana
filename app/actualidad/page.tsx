import type { Metadata } from "next";
import { Seccion, BOTON, BOTON_LINEA } from "../_ui/Pagina";
import Portada from "../_ui/Portada";
import Image from "next/image";
import Revelar from "../_ui/Revelar";
import IncrustadoRed from "../_ui/IncrustadoRed";
import { metadataDe } from "../_contenido/rutas";
import {
  PUBLICACIONES,
  REDES_INFO,
  ICONOS,
  fechaLegible,
  type Red,
} from "../_contenido/publicaciones";

export const metadata: Metadata = metadataDe("/actualidad");

/** Canales con enlace: YouTube aún no tiene, así que no aparece todavía. */
const CANALES = (Object.keys(REDES_INFO) as Red[]).filter(
  (r) => REDES_INFO[r].url
);

export default function Actualidad() {
  const hay = PUBLICACIONES.length > 0;

  return (
    <div className="flex-1 bg-white">
      <Portada
        path="/actualidad"
        src="/portadas/actualidad.jpg"
        titulo="Lo que venimos publicando"
        entradilla="Recogemos aquí lo más importante de lo que compartimos en nuestras redes."
      />

      {hay ? (
        <Seccion>
          <Revelar as="ol" className="grid gap-14 sm:gap-20">
            {PUBLICACIONES.map((p) => {
              const red = REDES_INFO[p.red];
              return (
                <li
                  key={p.slug}
                  className="grid gap-6 md:grid-cols-[1.1fr_1fr] md:gap-12"
                >
                  {p.imagen && (
                    <Image
                      src={p.imagen}
                      alt=""
                      width={900}
                      height={600}
                      sizes="(min-width: 768px) 560px, 100vw"
                      loading="lazy"
                      /* self-start y proporción fija en TODOS los tamaños:
                         en una fila flex la imagen se estira a la altura de la
                         tarjeta, y al abrir el incrustado esa altura pasa de
                         217 px a 1007 px — la miniatura quedaba como una tira
                         vertical recortada. */
                      className="aspect-[3/2] w-full self-start object-cover"
                    />
                  )}

                  <div className="self-center">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gris-medio">
                    <span className="inline-flex items-center gap-1.5 font-medium text-verde-profundo">
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="h-4 w-4 fill-current"
                      >
                        <path d={ICONOS[p.red]} />
                      </svg>
                      {red.nombre}
                    </span>
                    <span aria-hidden="true" className="text-verde/50">
                      ·
                    </span>
                    <time dateTime={p.fecha}>{fechaLegible(p.fecha)}</time>
                  </div>

                  <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight sm:text-4xl font-semibold text-balance text-verde-profundo">
                    {p.titulo}
                  </h2>
                  <p className="mt-3 text-lg text-gris-medio">{p.extracto}</p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={BOTON}
                    >
                      Ver en {red.nombre}
                    </a>
                    {/* basis-full: al cargarse, el marco baja a su propia línea
                        en lugar de quedar apretado junto a los botones */}
                    {p.incrustar && (
                      <IncrustadoRed red={p.red} url={p.url} titulo={p.titulo} />
                    )}
                  </div>
                  </div>
                </li>
              );
            })}
          </Revelar>
        </Seccion>
      ) : (
        /* Estado honesto: la organización sí publica, solo que todavía no se ha
           recogido nada aquí. Se envía al visitante donde el contenido existe,
           en lugar de dejar una página en blanco. */
        <Seccion>
          <div className="max-w-3xl">
            <p className="text-lg text-grafito">
              Publicamos nuestras actividades y comunicados en redes sociales.
              Aquí iremos recogiendo lo más importante; mientras tanto, puedes
              seguirnos directamente:
            </p>

            <ul className="mt-6 flex flex-wrap gap-3">
              {CANALES.map((r) => (
                <li key={r}>
                  <a
                    href={REDES_INFO[r].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={BOTON_LINEA}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="h-4 w-4 fill-current"
                    >
                      <path d={ICONOS[r]} />
                    </svg>
                    {REDES_INFO[r].nombre}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Seccion>
      )}
    </div>
  );
}
