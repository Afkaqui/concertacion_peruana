import Image from "next/image";
import Migas from "./Migas";

/**
 * Portada de sección: la foto manda y el título va encima, a la izquierda.
 *
 * El velo (`.velo`, en globals.css) es denso donde hay texto y casi nada
 * arriba. El color sólido va además en el propio <header>: si la foto tarda o
 * falla, el texto blanco sigue siendo legible.
 *
 * La imagen es decorativa (`alt=""`): el título ya está en el <h1>.
 */
export default function Portada({
  src,
  path,
  antetitulo,
  titulo,
  entradilla,
}: {
  src: string;
  path: string;
  antetitulo?: string;
  titulo: string;
  entradilla?: string;
}) {
  return (
    <header className="velo relative isolate flex min-h-[min(34rem,68svh)] flex-col justify-between overflow-hidden bg-grafito text-white">
      <Image
        src={src}
        alt=""
        width={1600}
        height={686}
        sizes="(max-aspect-ratio: 1/1) 160vw, 100vw"
        priority
        className="portada-foto absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <Migas path={path} />

      <div className="mx-auto w-full max-w-6xl px-6 pt-20 pb-12 sm:pb-16">
        {antetitulo && <p className="mb-3 font-semibold">{antetitulo}</p>}
        <h1 className="max-w-5xl font-serif text-[clamp(2.1rem,1.2rem+4.2vw,5rem)] leading-[1.04] font-semibold tracking-tight text-balance">
          {titulo}
        </h1>
        {entradilla && <p className="mt-5 max-w-2xl text-lg sm:text-xl">{entradilla}</p>}
      </div>
    </header>
  );
}
