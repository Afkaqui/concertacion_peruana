"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

/**
 * Miles de puntos dispersos convergen en el trébol institucional: «Unidad en la
 * Diversidad» y «Concertación» hechas mecanismo (doc. 04 §3).
 *
 * Mismo concepto que el prototipo en three.js, rehecho sobre canvas 2D: eran
 * ~750 KB de librería para un logo de 160 px. Al terminar, los puntos ceden el
 * sitio al logo nítido y el bucle se detiene: no gasta batería en reposo.
 *
 * El lienzo es mayor que el logo para que los puntos lleguen desde fuera, sin
 * verse recortados en un cuadrado.
 */
const DURACION = 2600;
const MARGEN = 2.2; // lado del lienzo respecto del logo

function debeAnimar(): boolean {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const con = (navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  }).connection;
  if (con?.saveData || /2g|3g/.test(con?.effectiveType ?? "")) return false;
  return (navigator.hardwareConcurrency ?? 4) > 2;
}

export default function TrebolPuntos() {
  const lienzo = useRef<HTMLCanvasElement>(null);
  const logo = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const c = lienzo.current;
    const img = logo.current;
    const ctx = c?.getContext("2d");
    if (!c || !img || !ctx || !debeAnimar()) return;

    let raf = 0;
    let vivo = true;

    const empezar = () => import("./_treboles").then(({ decodificarTrebol }) => {
      if (!vivo) return;
      const destino = decodificarTrebol();
      const n = destino.length / 2;
      const origen = new Float32Array(n * 2);
      const semilla = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const r = 1.3 + Math.random();
        origen[i * 2] = Math.cos(a) * r;
        origen[i * 2 + 1] = Math.sin(a) * r;
        semilla[i] = Math.random();
      }

      const dpr = Math.min(window.devicePixelRatio, 2);
      const lado = c.clientWidth * dpr;
      c.width = c.height = lado;
      const escala = lado / MARGEN / 2;
      const punto = 1.3 * dpr;
      ctx.fillStyle = "#00a35e";
      img.style.opacity = "0";

      let t0 = 0;
      const dibujar = (t: number) => {
        t0 ||= t;
        const avance = Math.min((t - t0) / DURACION, 1);
        ctx.clearRect(0, 0, lado, lado);
        for (let i = 0; i < n; i++) {
          // Cada punto llega en un momento distinto: acuerdo progresivo, no
          // un interruptor.
          const p = Math.min(Math.max((avance - semilla[i] * 0.35) / 0.65, 0), 1);
          const e = 1 - (1 - p) ** 4;
          const x = origen[i * 2] + (destino[i * 2] - origen[i * 2]) * e;
          const y = origen[i * 2 + 1] + (destino[i * 2 + 1] - origen[i * 2 + 1]) * e;
          ctx.globalAlpha = 0.25 + 0.75 * e;
          ctx.fillRect(lado / 2 + x * escala, lado / 2 - y * escala, punto, punto);
        }
        if (avance < 1) raf = requestAnimationFrame(dibujar);
        else {
          img.style.opacity = "";
          c.style.opacity = "0";
        }
      };
      raf = requestAnimationFrame(dibujar);
    }, () => {
      /* sin los puntos queda el logo, que nunca se ocultó */
    });

    // Está a media página: empieza cuando se ve, no al cargar.
    const vista = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      vista.disconnect();
      empezar();
    }, { threshold: 0.6 });
    vista.observe(img);

    return () => {
      vivo = false;
      vista.disconnect();
      cancelAnimationFrame(raf);
      img.style.opacity = "";
    };
  }, []);

  return (
    <div className="relative aspect-square">
      <Image
        ref={logo}
        src="/logo-384.png"
        alt="Partido de la Concertación Peruana — Dios, Patria, Familia"
        width={384}
        height={384}
        sizes="208px"
        className="h-full w-full object-contain transition-opacity duration-500"
      />
      <canvas
        ref={lienzo}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[60%] h-[220%] w-[220%] transition-opacity duration-700"
      />
    </div>
  );
}
