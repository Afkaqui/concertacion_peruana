/**
 * Cargador de next/image para el export estático: apunta a los WebP que genera
 * scripts/optimizar-imagenes.mjs. Los anchos posibles son los de next.config.ts.
 */
export default function cargador({ src, width }: { src: string; width: number }) {
  return `/_img${src.replace(/\.\w+$/, "")}-${width}.webp`;
}
