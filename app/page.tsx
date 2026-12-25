import Link from "./_ui/Enlace";
import TrebolPuntos from "./TrebolPuntos";
import Recorrido from "./Recorrido";
import Image from "next/image";
import Revelar from "./_ui/Revelar";
import { IDEARIO } from "./_contenido/ideario";
import { VISION } from "./_contenido/institucional";
import DatosEstructurados from "./_ui/DatosEstructurados";
import type { Metadata } from "next";
import { metadataDe } from "./_contenido/rutas";
import CarruselActividades from "./_ui/CarruselActividades";
import { ACTIVIDADES } from "./_contenido/actividades";

export const metadata: Metadata = metadataDe("");

const EJES = [
  "Agricultura",
  "Turismo",
  "Industria",
  "Innovación tecnológica",
  "Pesquería",
  "Minería responsable",
];

export default function Home() {
  return (
    <div className="flex-1 bg-verde-claro">
      <DatosEstructurados />

      <Recorrido />

      {/* ── Los tres principios ─────────────────────────────────── */}
      <section className="overflow-x-clip bg-white">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 py-16 sm:py-24 md:grid-cols-[13rem_1fr] md:gap-16">
          <div className="mx-auto w-40 md:w-52">
            <TrebolPuntos />
          </div>
          <Revelar as="ul">
            {[
              {
                t: "Dios",
                d: "La dignidad de la persona tiene un fundamento trascendente: es inviolable y no la otorga el Estado.",
              },
              {
                t: "Patria",
                d: "Un solo Perú, diverso y fraterno. La peruanidad como suma de identidades, no como uniformidad.",
              },
              {
                t: "Familia",
                d: "Pilar de la sociedad y primer espacio donde se forman los valores básicos de la convivencia.",
              },
            ].map((x) => (
              <li
                key={x.t}
                className="grid gap-x-10 gap-y-1 border-t border-verde-profundo/25 py-6 last:border-b sm:grid-cols-[12rem_1fr] sm:items-baseline"
              >
                <h2 className="font-serif text-4xl font-semibold tracking-tight text-verde-profundo sm:text-5xl">
                  {x.t}
                </h2>
                <p className="text-lg text-grafito">{x.d}</p>
              </li>
            ))}
          </Revelar>
        </div>
      </section>

      {/* ── Ideario ─────────────────────────────────────────────── */}
      <section className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-24">
        <h2 className="font-serif text-3xl font-semibold tracking-tight text-verde-profundo sm:text-5xl">
          Seis pilares, una sola convicción
        </h2>
        <Revelar as="ul" className="mt-10 grid sm:grid-cols-2 sm:gap-x-16">
          {IDEARIO.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/ideario/${p.slug}`}
                className="group block h-full border-t border-verde-profundo/25 py-6 focus-visible:ring-2 focus-visible:ring-verde-profundo focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                <h3 className="font-serif text-2xl leading-snug font-semibold text-balance text-verde-profundo underline-offset-8 group-hover:underline">
                  {p.nombre}
                </h3>
                <p className="mt-1 text-gris-medio">{p.sumario}</p>
              </Link>
            </li>
          ))}
        </Revelar>
      </section>

      {/* Aparece solo cuando haya fotos propias en _contenido/actividades.ts */}
      <CarruselActividades actividades={ACTIVIDADES} />

      {/* ── Visión y ejes ───────────────────────────────────────── */}
      <section className="grid bg-grafito text-white lg:grid-cols-2">
        <div className="min-h-72 overflow-hidden lg:min-h-0">
          <Image
            src="/peru/turismo.jpg"
            alt="Machu Picchu entre la niebla, Cusco"
            width={1800}
            height={1200}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="portada-foto h-full max-h-[28rem] w-full object-cover lg:max-h-none"
          />
        </div>
        <div className="px-6 py-14 sm:p-16">
          <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-5xl">
            Hacia dónde vamos
          </h2>
          <p className="mt-6 text-white/90">{VISION}</p>
          <p className="mt-4">
            <Link
              href="/institucional"
              className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              Ver misión y objetivos estratégicos
            </Link>
          </p>
          <h3 className="mt-8 font-serif text-xl font-semibold">
            Sobre qué construir el desarrollo
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {EJES.map((e) => (
              <li key={e} className="rounded-full border border-white/40 px-4 py-1.5 text-base">
                {e}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
