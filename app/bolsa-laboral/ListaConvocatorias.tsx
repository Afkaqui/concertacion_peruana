"use client";

import { useEffect, useState } from "react";
import Revelar from "../_ui/Revelar";
import { BOTON_LINEA } from "../_ui/Pagina";
import {
  API,
  MODALIDADES,
  detalle,
  fechaLegible,
  type Convocatoria,
} from "../_contenido/bolsa";

/**
 * Lista de convocatorias.
 *
 * Arranca con lo que trajo el build —ya viene dentro del HTML— y vuelve a
 * pedirlas al montar. Eso corrige lo que haya vencido o entrado desde el último
 * despliegue sin sacrificar el SEO. Si la petición falla, se queda lo del build.
 */
export default function ListaConvocatorias({
  iniciales,
}: {
  iniciales: Convocatoria[];
}) {
  const [convocatorias, setConvocatorias] = useState(iniciales);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`${API}/convocatorias`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (Array.isArray(d?.convocatorias)) setConvocatorias(d.convocatorias);
      })
      .catch(() => {
        /* se conserva lo del build */
      });
    return () => ctrl.abort();
  }, []);

  if (!convocatorias.length) {
    return (
      <div className="max-w-2xl">
        <p className="font-serif text-3xl font-semibold text-verde-profundo">
          Todavía no hay convocatorias abiertas
        </p>
        <p className="mt-3 text-lg text-gris-medio">
          Publicamos aquí las que encajan con los principios de la Asociación.
          Cuando haya alguna, aparecerá en esta página.
        </p>
      </div>
    );
  }

  return (
    <Revelar as="ul" className="border-b border-verde-profundo/25">
      {convocatorias.map((c) => (
        <li key={c.id} className="border-t border-verde-profundo/25">
          <article className="grid gap-x-10 gap-y-4 py-8 md:grid-cols-[1fr_auto_auto] md:items-center">
            <div>
              {/* h2, no h3: las convocatorias cuelgan directamente del h1. */}
              <h2 className="font-serif text-2xl leading-tight font-semibold tracking-tight text-balance text-verde-profundo sm:text-3xl">
                {c.titulo}
              </h2>
              <p className="mt-2 font-medium text-grafito">
                {c.organizacion}
                {c.ubicacion && `, ${c.ubicacion}`}
              </p>
              <p className="mt-1 text-gris-medio">
                {[detalle(c), c.modalidad && (MODALIDADES[c.modalidad] ?? c.modalidad)]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </div>

            <p className="text-gris-medio md:whitespace-nowrap">
              {c.vigente_hasta ? (
                <>
                  Postula hasta{" "}
                  <span className="block font-semibold text-grafito">
                    {fechaLegible(c.vigente_hasta)}
                  </span>
                </>
              ) : (
                <>
                  Publicada{" "}
                  <span className="block">{fechaLegible(c.publicada_en)}</span>
                </>
              )}
            </p>

            {/* La postulación ocurre SIEMPRE en la fuente original, nunca aquí:
                es lo que mantiene el sitio sin recoger datos personales. No
                convertir esto en un formulario sin resolver antes el marco de
                la Ley 29733 (doc. 06 §5). */}
            <a
              href={c.url_fuente}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BOTON_LINEA} justify-self-start`}
            >
              Ver convocatoria
              <span className="sr-only">
                : {c.titulo} (se abre en otra pestaña)
              </span>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
                <path d="M14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7ZM5 5h5V3H3v18h18v-7h-2v5H5V5Z" />
              </svg>
            </a>
          </article>
        </li>
      ))}
    </Revelar>
  );
}
