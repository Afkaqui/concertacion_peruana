import type { ReactNode } from "react";

/**
 * Piezas comunes de las páginas de contenido.
 *
 * Sin tarjetas: el contenido va en filas a todo el ancho, separadas por un
 * filete, con el título a la izquierda y el texto a la derecha. Es el mismo
 * lenguaje de la portada. Las cajas blancas con sombra hacían que un aviso
 * legal, un pilar y una oferta de empleo pesaran lo mismo.
 */

export const ENFOQUE =
  "focus-visible:ring-2 focus-visible:ring-verde-profundo focus-visible:ring-offset-2 focus-visible:outline-none";

export const BOTON = `inline-flex min-h-12 items-center gap-2 rounded-full bg-verde-profundo px-6 font-semibold text-white transition-colors hover:bg-grafito ${ENFOQUE}`;

export const BOTON_LINEA = `inline-flex min-h-12 items-center gap-2 rounded-full border border-verde-profundo/50 px-6 font-semibold text-verde-profundo transition-colors hover:bg-verde-claro ${ENFOQUE}`;

export function Seccion({
  titulo,
  children,
  tono = "blanco",
}: {
  titulo?: string;
  children: ReactNode;
  tono?: "blanco" | "claro";
}) {
  return (
    <section className={tono === "claro" ? "bg-verde-claro" : ""}>
      <div
        className={`mx-auto w-full max-w-6xl px-6 py-14 sm:py-20 ${
          titulo ? "grid gap-8 lg:grid-cols-[19rem_1fr] lg:gap-16" : ""
        }`}
      >
        {titulo && (
          <h2 className="font-serif text-3xl leading-tight font-semibold tracking-tight text-balance text-verde-profundo sm:text-4xl">
            {titulo}
          </h2>
        )}
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

/** Declaración de estado, en banda: debe leerse antes que lo que hay debajo. */
export function Aviso({
  etiqueta,
  children,
}: {
  etiqueta: string;
  children: ReactNode;
}) {
  return (
    <aside className="bg-verde-profundo text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-4 px-6 py-12 sm:py-16 lg:grid-cols-[19rem_1fr] lg:gap-16">
        <p className="font-serif text-2xl font-semibold">{etiqueta}</p>
        <div>{children}</div>
      </div>
    </aside>
  );
}

/** Cita literal del Ideario, en las páginas doctrinarias. */
export function Ancla({ children }: { children: ReactNode }) {
  return (
    <blockquote className="max-w-5xl font-serif text-3xl leading-[1.12] font-semibold tracking-tight text-balance text-verde-profundo sm:text-5xl lg:text-6xl">
      {children}
    </blockquote>
  );
}
