"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import SectionTitle from "@/components/ui/SectionTitle";
import AnimatedSection from "./AnimatedSection";

interface ProjectGalleryProps {
  labels: { left: string; right: string; enlarge: string; close: string };
  sectionTitle: string;
  title: string;
  images: string[];
  /** Pie de cada imagen (mismo orden). Si falta, se saca del nombre del archivo. */
  captions?: string[];
  /** Versión de cada imagen para el modo oscuro (mismo orden). Se elige con CSS, sin JavaScript. */
  imagesDark?: string[];
  /** "phone": capturas verticales de móvil, en tarjetas más estrechas. */
  shape?: "wide" | "phone";
}

export default function ProjectGallery({
  sectionTitle,
  labels,
  title,
  images,
  captions,
  imagesDark,
  shape = "wide",
}: ProjectGalleryProps) {
  const phone = shape === "phone";
  const scrollRef = useRef<HTMLDivElement>(null);
  // Imagen ampliada: un <dialog> nativo (Esc lo cierra y atrapa el foco)
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const caption = (i: number) =>
    captions?.[i] ?? (images[i].split("/").pop()?.replace(".webp", "").replaceAll("-", " ") || "Screenshot");
  const show = (i: number) => {
    setOpen(i);
    dialogRef.current?.showModal();
  };

  if (!images || images.length === 0) return null;

  // Solo activamos el carrusel si no caben todas a la vez (2 apaisadas o 3 de móvil)
  const hasCarousel = images.length > (phone ? 3 : 2);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { clientWidth, scrollLeft } = scrollRef.current;
      const scrollTo = direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <AnimatedSection>
      <section className="animate-fade-in relative group/carousel">
        
        <SectionTitle title={sectionTitle} />

        <div className="relative mt-8">
          
          {/* Botón Izquierdo */}
          {hasCarousel && (
            <button 
              onClick={() => scroll("left")}
              className="absolute -left-4 md:-left-6 top-1/2 -translate-y-1/2 z-20 p-2 bg-bg border border-line-2 rounded-full text-body hover:text-accent hover:border-accent hover:bg-surface-2 transition-all shadow-lg opacity-0 md:group-hover/carousel:opacity-100 hidden md:flex items-center justify-center"
              aria-label={labels.left}
            >
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
            </button>
          )}

          {/* Contenedor del Carrusel (Misma lógica que en Projects) */}
          <div 
            ref={scrollRef}
            className="flex flex-row flex-nowrap overflow-x-auto gap-6 snap-x snap-mandatory py-4 -my-4 [&::-webkit-scrollbar]:hidden"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {images.map((image, i) => {
              const imageName = caption(i);

              return (
                <figure
                  key={image}
                  // flex-none y w-[calc...] obligan a que midan exactamente la mitad y no se estiren
                  className={`group relative flex-none ${phone ? "w-[70%] sm:w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1rem)]" : "w-[85%] md:w-[calc(50%-0.75rem)]"} snap-start flex flex-col rounded-xl border border-line bg-surface/60 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-surface shadow-lg`}
                >
                  <button
                    type="button"
                    onClick={() => show(i)}
                    aria-label={`${labels.enlarge}: ${imageName}`}
                    className={`relative w-full ${phone ? "aspect-[412/860]" : "aspect-video"} p-4 flex items-center justify-center bg-gradient-to-br from-surface-2/80 to-surface-2/30 cursor-zoom-in`}
                  >
                    <Image
                      src={image}
                      alt={`${title} - ${imageName}`}
                      width={phone ? 412 : 1600}
                      height={phone ? 860 : 900}
                      loading="lazy"
                      className={`w-full h-full object-contain rounded-md transition-transform duration-500 group-hover:scale-105 drop-shadow-2xl ${imagesDark?.[i] ? "dark:hidden" : ""}`}
                    />
                    {imagesDark?.[i] && (
                      <Image
                        src={imagesDark[i]}
                        alt={`${title} - ${imageName}`}
                        width={1600}
                        height={900}
                        loading="lazy"
                        className="hidden dark:block w-full h-full object-contain rounded-md transition-transform duration-500 group-hover:scale-105 drop-shadow-2xl"
                      />
                    )}
                  </button>

                  <figcaption className="w-full px-5 py-4 text-sm font-medium text-muted border-t border-line group-hover:text-accent transition-colors duration-300 first-letter:uppercase flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-subtle group-hover:bg-accent transition-colors duration-300 shadow-sm" />
                    {imageName}
                  </figcaption>
                </figure>
              );
            })}
          </div>

          {/* Botón Derecho */}
          {hasCarousel && (
            <button 
              onClick={() => scroll("right")}
              className="absolute -right-4 md:-right-6 top-1/2 -translate-y-1/2 z-20 p-2 bg-bg border border-line-2 rounded-full text-body hover:text-accent hover:border-accent hover:bg-surface-2 transition-all shadow-lg opacity-0 md:group-hover/carousel:opacity-100 hidden md:flex items-center justify-center"
              aria-label={labels.right}
            >
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
            </button>
          )}

        </div>

        <dialog
          ref={dialogRef}
          onClose={() => setOpen(null)}
          onClick={() => dialogRef.current?.close()}
          aria-label={open !== null ? caption(open) : undefined}
          className="m-auto max-w-[95vw] max-h-[95vh] bg-transparent p-0 backdrop:bg-black/90 backdrop:backdrop-blur-sm cursor-zoom-out"
        >
          {open !== null && (
            <figure className="flex flex-col items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element -- tamaño original, sin optimizar */}
              <img
                src={images[open]}
                alt={`${title} - ${caption(open)}`}
                className={`max-w-[95vw] max-h-[85vh] object-contain rounded-lg ${imagesDark?.[open] ? "dark:hidden" : ""}`}
              />
              {imagesDark?.[open] && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={imagesDark[open]}
                  alt={`${title} - ${caption(open)}`}
                  className="hidden dark:block max-w-[95vw] max-h-[85vh] object-contain rounded-lg"
                />
              )}
              <figcaption className="text-sm text-white/90">
                {caption(open)} · <span className="underline">{labels.close}</span>
              </figcaption>
            </figure>
          )}
        </dialog>

      </section>
    </AnimatedSection>
  );
}