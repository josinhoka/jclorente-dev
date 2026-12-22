"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Estado de un carrusel horizontal (una fila con scroll): si hay más elementos de los que caben, cuál es el
 * primero visible y cuántos se ven a la vez. Lo usan la lista de proyectos y las galerías para enseñar flechas
 * y puntos, de modo que se vea que hay más a un lado.
 */
export function useCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(false);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(1);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement | undefined;
    const second = el.children[1] as HTMLElement | undefined;
    const step = first && second ? second.offsetLeft - first.offsetLeft : el.clientWidth;
    setOverflow(el.scrollWidth > el.clientWidth + 2);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
    setVisible(Math.max(1, Math.round(el.clientWidth / step)));
    setActive(Math.round(el.scrollLeft / step));
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  /** Desplaza una pantalla a la izquierda o a la derecha. */
  const page = (direction: "left" | "right") => {
    const el = ref.current;
    if (!el) return;
    const delta = direction === "left" ? -el.clientWidth : el.clientWidth;
    el.scrollTo({ left: el.scrollLeft + delta, behavior: "smooth" });
  };

  /** Lleva el elemento i al principio de la fila. */
  const goTo = (i: number) => {
    const el = ref.current;
    const first = el?.children[0] as HTMLElement | undefined;
    const target = el?.children[i] as HTMLElement | undefined;
    if (el && first && target) el.scrollTo({ left: target.offsetLeft - first.offsetLeft, behavior: "smooth" });
  };

  const isVisible = (i: number) => i >= active && i < active + visible;

  return { ref, update, overflow, atEnd, atStart: active === 0, page, goTo, isVisible };
}

/** Clases de las flechas: siempre visibles en tablet y PC, ocultas en móvil (allí se desliza con el dedo). */
export const carouselArrowClass =
  "absolute top-1/2 -translate-y-1/2 z-20 p-2 bg-bg border border-line-2 rounded-full text-body hover:text-accent hover:border-accent hover:bg-surface-2 transition-all shadow-lg hidden md:flex items-center justify-center disabled:opacity-0 disabled:pointer-events-none";
