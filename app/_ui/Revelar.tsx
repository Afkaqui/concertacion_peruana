/**
 * Revelado al entrar en pantalla, con CSS puro (`animation-timeline: view()`).
 *
 * Antes lo hacía anime.js con IntersectionObserver. Desde octubre de 2026 las
 * animaciones ligadas al scroll funcionan en Chrome, Edge, Safari y Firefox,
 * así que ya no hace falta descargar ni ejecutar nada. El efecto vive en
 * globals.css (`.revelar`).
 *
 * Nada puede quedar invisible: si el navegador no lo soporta o el sistema pide
 * menos movimiento, la regla no se aplica y el contenido se ve sin más.
 */
export default function Revelar({
  children,
  className = "",
  /** Para animar los elementos de una lista, el contenedor TIENE que ser la
      propia lista: un <div> intermedio rompería la relación lista/elemento. */
  as: Etiqueta = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol" | "section";
}) {
  return <Etiqueta className={`revelar ${className}`}>{children}</Etiqueta>;
}
