import type { Metadata } from "next";
import Link from "../../_ui/Enlace";
import { notFound } from "next/navigation";
import { Seccion, Ancla } from "../../_ui/Pagina";
import { IDEARIO, porSlug } from "../../_contenido/ideario";
import { metadataDe } from "../../_contenido/rutas";
import Portada from "../../_ui/Portada";
import Revelar from "../../_ui/Revelar";

/** Fotografía de portada, una por pilar. */
const PORTADAS_PILAR = [
  "/peru/sierra.jpg",
  "/peru/andes.jpg",
  "/peru/campo.jpg",
  "/peru/costa.jpg",
  "/peru/turismo.jpg",
  "/portadas/ideario.jpg",
];

// Obligatorio con `output: 'export'`: las rutas dinámicas necesitan conocer
// todos sus parámetros en compilación (doc. 03 §1.1).
export function generateStaticParams() {
  return IDEARIO.map((p) => ({ pilar: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ pilar: string }>;
}): Promise<Metadata> {
  const { pilar } = await params;
  return metadataDe(`/ideario/${pilar}`);
}

export default async function PaginaPilar({
  params,
}: {
  params: Promise<{ pilar: string }>;
}) {
  const { pilar } = await params;
  const p = porSlug(pilar);
  if (!p) notFound();

  const i = IDEARIO.findIndex((x) => x.slug === p.slug);
  const siguiente = IDEARIO[(i + 1) % IDEARIO.length];

  return (
    <div className="flex-1 bg-white">
      {/* Una foto por pilar, no su tarjeta de cita: esa lleva la misma frase
          que el <Ancla> de abajo y se leería dos veces */}
      <Portada
        path={`/ideario/${p.slug}`}
        src={PORTADAS_PILAR[i % PORTADAS_PILAR.length]}
        antetitulo={`Pilar ${i + 1} de 6`}
        titulo={p.nombre}
      />

      <Seccion tono="claro">
        <Ancla>«{p.ancla}»</Ancla>
      </Seccion>

      <Seccion titulo="Qué afirmamos">
        <div className="grid gap-6 text-xl leading-relaxed text-grafito">
          {p.parrafos.map((t, n) => (
            <p key={n}>{t}</p>
          ))}
        </div>
      </Seccion>

      <Seccion titulo="Qué significa en la práctica" tono="claro">
        <Revelar as="ul" className="border-b border-verde-profundo/25">
          {p.practica.map((t, n) => (
            <li key={n} className="border-t border-verde-profundo/25 py-5 text-lg text-grafito">
              {t}
            </li>
          ))}
        </Revelar>
      </Seccion>

      {/* Se lee como recorrido, no como archivo (doc. 02 §4.4) */}
      <nav aria-label="Más pilares" className="bg-grafito text-white">
        <div className="mx-auto w-full max-w-6xl px-6 py-14 sm:py-20">
          <Link
            href={`/ideario/${siguiente.slug}`}
            className="group block focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <span className="text-lg">Siguiente pilar</span>
            <span className="mt-2 block font-serif text-4xl leading-[1.05] font-semibold tracking-tight text-balance underline-offset-8 group-hover:underline sm:text-6xl">
              {siguiente.nombre}
            </span>
          </Link>
          <Link
            href="/ideario"
            className="mt-8 inline-flex min-h-11 items-center font-semibold underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            Ver los seis pilares
          </Link>
        </div>
      </nav>
    </div>
  );
}
