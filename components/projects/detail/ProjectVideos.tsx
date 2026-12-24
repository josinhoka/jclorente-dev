"use client";

import { useEffect, useRef } from "react";
import SectionTitle from "@/components/ui/SectionTitle";
import type { ProjectVideoItem } from "@/types/project";

// Varios vídeos cortos para comparar (por ejemplo, versiones de un juego). Igual que ProjectVideo: sin sonido,
// en bucle y con controles (desde ellos se puede activar el sonido). React no escribe `muted` en el HTML del
// servidor, así que se silencian y arrancan aquí; con «menos movimiento» no arrancan solos.
// Si el primero es apaisado y los demás no, el primero ocupa toda la fila en tablet y PC.
export default function ProjectVideos({
  title,
  alt,
  videos,
  firstWide = false,
}: {
  title: string;
  alt: string;
  videos: ProjectVideoItem[];
  firstWide?: boolean;
}) {
  const refs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (const video of refs.current) {
      if (!video) continue;
      video.muted = true;
      video.play().catch(() => {
        // autoplay bloqueado: quedan el póster y los controles
      });
    }
  }, []);

  return (
    <section>
      <SectionTitle title={title} />
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {videos.map((v, i) => (
          <figure
            key={v.src}
            className={`flex flex-col rounded-xl border border-line bg-surface/60 overflow-hidden ${
              firstWide && i === 0 ? "md:col-span-2" : ""
            }`}
          >
            <div className="flex flex-1 items-center justify-center p-4">
              <video
                ref={(el) => {
                  refs.current[i] = el;
                }}
                src={v.src}
                poster={v.poster}
                aria-label={v.caption ? `${alt} · ${v.caption}` : alt}
                muted
                loop
                playsInline
                controls
                preload="metadata"
                className={`w-full rounded-md ${firstWide && i === 0 ? "max-w-2xl" : ""}`}
              />
            </div>
            {v.caption && (
              <figcaption className="border-t border-line px-5 py-4 text-sm font-medium text-muted">{v.caption}</figcaption>
            )}
          </figure>
        ))}
      </div>
    </section>
  );
}
