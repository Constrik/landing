import { preload } from "react-dom";
import type { Screenshot } from "@/lib/products";

const SIZES = "(min-width: 1024px) 1024px, 100vw";

/**
 * Capturas ya optimizadas en el repo (WebP a 800 y 1500 px), servidas como
 * estáticos: no pasan por el optimizador de imágenes, así que no hay primera
 * carga en frío.
 */
export function ProductScreenshot({
  shot,
  priority = false,
}: {
  shot: Screenshot;
  priority?: boolean;
}) {
  const srcSet = `${shot.src}-800.webp 800w, ${shot.src}-1500.webp 1500w`;
  const src = `${shot.src}-1500.webp`;
  if (priority) {
    preload(src, {
      as: "image",
      imageSrcSet: srcSet,
      imageSizes: SIZES,
      fetchPriority: "high",
    });
  }
  return (
    <figure className="mx-auto max-w-5xl">
      <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          srcSet={srcSet}
          sizes={SIZES}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className="w-full h-auto"
        />
      </div>
      <figcaption className="mt-3 text-center text-xs text-slate-500">
        {shot.alt}.
        {shot.example !== false && " Estudio de ejemplo con datos ficticios."}
      </figcaption>
    </figure>
  );
}
