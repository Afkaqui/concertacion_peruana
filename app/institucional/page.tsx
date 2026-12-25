import type { Metadata } from "next";
import { Seccion } from "../_ui/Pagina";
import { VISION, MISION, PILARES, MATRIZ } from "../_contenido/institucional";
import { metadataDe } from "../_contenido/rutas";
import Portada from "../_ui/Portada";
import Revelar from "../_ui/Revelar";

export const metadata: Metadata = metadataDe("/institucional");

export default function Institucional() {
  return (
    <div className="flex-1 bg-white">
      <Portada
        path="/institucional"
        src="/portadas/institucional.jpg"
        titulo="Visión, misión y objetivos estratégicos"
        entradilla="La base político-programática que orienta nuestro trabajo y que sostiene el proyecto del Partido de la Concertación Peruana."
      />

      <Seccion titulo="Visión">
        <p className="text-xl leading-relaxed text-grafito">{VISION}</p>
      </Seccion>

      <Seccion titulo="Misión" tono="claro">
        <p className="text-xl leading-relaxed text-grafito">{MISION}</p>
      </Seccion>

      <Seccion titulo="Objetivos estratégicos">
        <Revelar as="ol" className="border-b border-verde-profundo/25">
          {PILARES.map((p) => (
            <li
              key={p.n}
              className="grid gap-x-8 gap-y-5 border-t border-verde-profundo/25 py-9 sm:grid-cols-[4rem_1fr]"
            >
              {/* El número existe en el documento institucional: no es adorno */}
              <span
                aria-hidden="true"
                className="font-serif text-6xl leading-none font-semibold text-verde-profundo tabular-nums"
              >
                {p.n}
              </span>
              <div>
                <h3 className="font-serif text-2xl leading-tight font-semibold tracking-tight text-balance text-verde-profundo">
                  {p.nombre}
                </h3>
                <dl className="mt-5 grid gap-x-10 gap-y-6 md:grid-cols-2">
                  {p.objetivos.map((o) => (
                    <div key={o.titulo}>
                      <dt className="font-semibold text-grafito">{o.titulo}</dt>
                      <dd className="mt-1 text-gris-medio">{o.texto}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          ))}
        </Revelar>
      </Seccion>

      <Seccion titulo="Matriz de alineamiento estratégico" tono="claro">
        <p className="mb-5 text-gris-medio">
          Cómo se conectan cada pilar, los valores que lo sustentan y el
          resultado que esperamos.
        </p>

        {/* Tabla ancha: se desplaza dentro de su contenedor, nunca el body (RNF-01) */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left text-base">
            <caption className="sr-only">
              Matriz de alineamiento estratégico: pilar, valores sustentantes y
              resultados esperados.
            </caption>
            <thead>
              <tr className="border-b-2 border-verde-profundo">
                <th scope="col" className="py-4 pr-6 font-semibold text-verde-profundo">
                  Pilar estratégico
                </th>
                <th scope="col" className="py-4 pr-6 font-semibold text-verde-profundo">
                  Valores y doctrina
                </th>
                <th scope="col" className="py-4 pr-6 font-semibold text-verde-profundo">
                  Resultado esperado
                </th>
              </tr>
            </thead>
            <tbody>
              {MATRIZ.map((f) => (
                <tr key={f.pilar} className="border-b border-verde-profundo/25">
                  <th
                    scope="row"
                    className="py-4 pr-6 align-top font-semibold text-grafito"
                  >
                    {f.pilar}
                  </th>
                  <td className="py-4 pr-6 align-top text-gris-medio">{f.valores}</td>
                  <td className="py-4 pr-6 align-top text-gris-medio">{f.resultado}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Seccion>
    </div>
  );
}
