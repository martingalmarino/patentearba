import { Car } from "@phosphor-icons/react/dist/ssr";
import type { VehicleImage as VehicleImageData } from "@/lib/vehicles";

type Props = {
  image?: VehicleImageData;
  /** Nombre visible, solo para el texto del placeholder cuando no hay foto. */
  name: string;
  /** Primera imagen visible de la página: carga eager y con prioridad alta. */
  priority?: boolean;
  /** Atributo `sizes` para que el navegador elija entre 600w y 1200w. */
  sizes: string;
  className?: string;
};

/**
 * Foto del modelo con el espacio reservado por CSS (`aspect-[3/2]`) y por
 * atributos width/height: no genera CLS aunque la imagen tarde en cargar.
 * Sin foto muestra un placeholder del mismo tamaño.
 */
export function VehicleImage({
  image,
  name,
  priority = false,
  sizes,
  className = "",
}: Props) {
  return (
    <div
      className={`relative aspect-[3/2] w-full overflow-hidden rounded-[8px] border border-line bg-accent-soft ${className}`}
    >
      {image ? (
        // Export estático con images.unoptimized: las variantes WebP se
        // pre-generan en /public/images/modelos, por eso va <img> y no next/image.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image.src}
          srcSet={
            image.srcSmall
              ? `${image.srcSmall} 600w, ${image.src} ${image.width}w`
              : undefined
          }
          sizes={image.srcSmall ? sizes : undefined}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-2 text-accent"
          role="img"
          aria-label={`Sin foto disponible de ${name}`}
        >
          <Car size={40} weight="light" aria-hidden />
          <span className="text-xs font-medium text-muted">Foto próximamente</span>
        </div>
      )}
    </div>
  );
}
