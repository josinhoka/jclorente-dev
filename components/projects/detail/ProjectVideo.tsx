"use client";

import { useEffect, useRef } from "react";
import SectionTitle from "@/components/ui/SectionTitle";

interface ProjectVideoProps {
  title: string;
  /** Texto para lectores de pantalla. */
  alt: string;
  src: string;
  poster?: string;
}

// Vídeo corto sin sonido, en bucle, con controles para poder pararlo.
// React no escribe el atributo `muted` en el HTML del servidor, y sin él el navegador bloquea el
// autoplay; por eso se silencia y se arranca aquí. Si el sistema pide menos movimiento, no arranca solo.
export default function ProjectVideo({ title, alt, src, poster }: ProjectVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.muted = true;
    video.play().catch(() => {
      // autoplay bloqueado: queda el póster y los controles
    });
  }, []);

  return (
    <section>
      <SectionTitle title={title} />
      <div className="mt-8 flex justify-center rounded-xl border border-line bg-surface/60 p-4">
        <video
          ref={ref}
          src={src}
          poster={poster}
          aria-label={alt}
          muted
          loop
          playsInline
          controls
          preload="metadata"
          className="w-full max-w-md rounded-md [image-rendering:pixelated]"
        />
      </div>
    </section>
  );
}
