/**
 * Genera versiones WebP a varios anchos de las fotos y logos de /public.
 *
 * POR QUÉ: con `output: 'export'` Next no optimiza imágenes, y un móvil de
 * 390 px descargaba el mismo JPG de 1600 px que un monitor.
 *
 * Los resultados van a public/_img/, fuera de git: se regeneran en cada build,
 * así que no pueden desincronizarse de los originales. Los anchos deben
 * coincidir con next.config.ts; los nombres, con app/_ui/cargador-imagenes.ts.
 */
import { mkdirSync, readdirSync, rmSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const PUBLIC = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
const SALIDA = join(PUBLIC, "_img");
const ANCHOS = [96, 256, 640, 960, 1280, 1920];
const CARPETAS = ["", "peru", "portadas", "publicaciones", "actividades", "actividades/muestra"];

rmSync(SALIDA, { recursive: true, force: true });

const tareas = [];
for (const carpeta of CARPETAS) {
  const origen = join(PUBLIC, carpeta);
  if (!existsSync(origen)) continue;
  mkdirSync(join(SALIDA, carpeta), { recursive: true });
  for (const f of readdirSync(origen).filter((f) => /\.(jpe?g|png)$/i.test(f))) {
    for (const w of ANCHOS) {
      const destino = join(SALIDA, carpeta, `${f.replace(/\.\w+$/, "")}-${w}.webp`);
      tareas.push(
        sharp(join(origen, f)).resize({ width: w, withoutEnlargement: true })
          .webp({ quality: 74, effort: 5 }).toFile(destino)
      );
    }
  }
}
await Promise.all(tareas);
console.log(`  imágenes optimizadas: ${tareas.length} archivos WebP`);
