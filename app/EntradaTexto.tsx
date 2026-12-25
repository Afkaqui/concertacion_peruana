/**
 * Secuencia de entrada del 404, con CSS puro. Los tiempos están en
 * globals.css, por `data-anim`.
 *
 * `contents` saca al envoltorio del layout para no romper la cadena flex.
 */
export default function EntradaTexto({ children }: { children: React.ReactNode }) {
  return <div className="entrada contents">{children}</div>;
}
