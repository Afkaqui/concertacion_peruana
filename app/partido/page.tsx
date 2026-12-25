import type { Metadata } from "next";
import Link from "../_ui/Enlace";
import { Seccion, Aviso, BOTON, BOTON_LINEA, ENFOQUE } from "../_ui/Pagina";
import { PILARES } from "../_contenido/institucional";
import { metadataDe } from "../_contenido/rutas";
import Portada from "../_ui/Portada";
import Revelar from "../_ui/Revelar";

/**
 * Subpágina del Partido de la Concertación Peruana.
 *
 * REDACCIÓN LEGALMENTE SENSIBLE. La fuente institucional describe a la
 * Asociación como "Base Político-Programática del Partido", y la matriz de
 * alineamiento fija como RESULTADO ESPERADO la "inscripción y consolidación
 * formal del Partido". Es decir: el Partido está EN FORMACIÓN.
 *
 * Por eso esta página no afirma en ningún punto que el Partido esté inscrito
 * en el Registro de Organizaciones Políticas del JNE, ni ofrece "afiliación"
 * en sentido registral. Antes de cambiar una sola de estas frases hay que
 * confirmar la situación registral con documentación (doc. 02 §1.1, Bloque A).
 */

export const metadata: Metadata = metadataDe("/partido");

const PILAR_INSTITUCIONAL = PILARES[0];

export default function Partido() {
  return (
    <div className="flex-1 bg-white">
      <Portada
        path="/partido"
        src="/portadas/partido.jpg"
        titulo="Partido de la Concertación Peruana"
        entradilla="La expresión política del trabajo que venimos construyendo desde la Asociación de la Concertación Peruana."
      />

      {/* Aviso de estado. Va arriba y sin rodeos: es lo primero que un
          periodista, una autoridad electoral o un ciudadano necesita saber. */}
        <Aviso etiqueta="Estado actual">
          <p className="text-2xl leading-snug">
            El Partido de la Concertación Peruana se encuentra{" "}
            <strong className="font-semibold">en proceso de constitución</strong>.
            Su inscripción y consolidación formal es uno de los objetivos
            estratégicos de la Asociación, no un hecho consumado.
          </p>
          <p className="mt-4 text-lg">
            Mientras ese proceso avanza, la Asociación de la Concertación
            Peruana es la organización que desarrolla la base doctrinaria,
            programática y territorial del proyecto.
          </p>
        </Aviso>

      <Seccion titulo="Qué nos proponemos">
        <p className="text-xl leading-relaxed text-grafito">
          Un partido humanista teísta, democrático participativo, concertador y
          fraterno, conformado por la unión de los peruanos de buena voluntad
          comprometidos con un cambio generacional de pensamiento y acción, para
          construir un Perú líder en Latinoamérica.
        </p>

        <Revelar className="mt-10 border-b border-verde-profundo/25">
          {PILAR_INSTITUCIONAL.objetivos.map((o) => (
            <article
              key={o.titulo}
              className="grid gap-x-10 gap-y-2 border-t border-verde-profundo/25 py-7 sm:grid-cols-[15rem_1fr]"
            >
              <h3 className="font-serif text-xl leading-snug font-semibold text-verde-profundo">
                {o.titulo}
              </h3>
              <p className="text-gris-medio">{o.texto}</p>
            </article>
          ))}
        </Revelar>
      </Seccion>

      <Seccion titulo="Sobre qué se construye" tono="claro">
        <p className="text-gris-medio">
          El proyecto no parte de cero: se sostiene sobre una doctrina ya
          formulada y sobre una propuesta institucional con objetivos definidos.
        </p>

        <ul className="mt-8 border-b border-verde-profundo/25">
          {[
            {
              href: "/ideario",
              t: "Nuestro Ideario",
              d: "Los seis pilares doctrinarios que orientan cada decisión.",
            },
            {
              href: "/institucional",
              t: "Propuesta institucional",
              d: "Visión, misión y los cuatro pilares estratégicos.",
            },
          ].map((x) => (
            <li key={x.href} className="border-t border-verde-profundo/25">
              <Link href={x.href} className={`group block py-6 ${ENFOQUE}`}>
                <h3 className="font-serif text-3xl font-semibold tracking-tight text-verde-profundo underline-offset-8 group-hover:underline">
                  {x.t}
                </h3>
                <p className="mt-1 text-gris-medio">{x.d}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Seccion>

      {/* PENDIENTE (doc. 02 §1.4): cuando se confirmen el WhatsApp y el correo
          institucionales, este bloque pasa a ser el canal directo de contacto.
          Hoy solo se ofrecen las redes, que son los únicos canales verificados. */}
      <Seccion titulo="Sumarse al proyecto">
        <p className="text-gris-medio">
          Si compartes estos principios y quieres participar, escríbenos por
          nuestras redes. Estamos construyendo bases en todo el país.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href="https://www.facebook.com/p/Partido-De-La-Concertaci%C3%B3n-Peruana-61582546580948/"
            target="_blank"
            rel="noopener noreferrer"
            className={BOTON}
          >
            Escríbenos en Facebook
          </a>
          <a
            href="https://www.instagram.com/partidodelaconcertacionperuana/"
            target="_blank"
            rel="noopener noreferrer"
            className={BOTON_LINEA}
          >
            Instagram
          </a>
        </div>
      </Seccion>
    </div>
  );
}
