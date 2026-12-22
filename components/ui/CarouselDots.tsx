/** Puntos bajo un carrusel: marcan los elementos visibles y llevan a cada uno al pulsarlos. */
export default function CarouselDots({
  labels,
  isVisible,
  goTo,
}: {
  labels: string[];
  isVisible: (i: number) => boolean;
  goTo: (i: number) => void;
}) {
  return (
    <div className="mt-6 flex justify-center gap-2">
      {labels.map((label, i) => (
        <button
          key={`${i}-${label}`}
          type="button"
          onClick={() => goTo(i)}
          aria-label={label}
          aria-current={isVisible(i) ? "true" : undefined}
          className={`h-2 rounded-full transition-all duration-300 ${
            isVisible(i) ? "w-6 bg-accent" : "w-2 bg-line-2 hover:bg-subtle"
          }`}
        />
      ))}
    </div>
  );
}
