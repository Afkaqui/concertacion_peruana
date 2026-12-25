import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export estático: sin servidor, portable a cualquier hosting.
  // Ver 02-PLAN-OPCION-2-DESARROLLO-INTEGRAL.md §6.1
  output: "export",

  // El optimizador por defecto necesita servidor. Los WebP los genera
  // scripts/optimizar-imagenes.mjs con ESTOS MISMOS anchos antes del build.
  images: {
    loader: "custom",
    loaderFile: "./app/_ui/cargador-imagenes.ts",
    imageSizes: [96, 256],
    deviceSizes: [640, 960, 1280, 1920],
  },

  // Una sola forma de URL. Debe coincidir con `alternates.canonical`
  // y con las URLs del sitemap. Ver 03-PLAN-SEO-METADATOS.md §7
  trailingSlash: false,
};

export default nextConfig;
