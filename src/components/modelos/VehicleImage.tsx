import { Car } from "@phosphor-icons/react/dist/ssr";
import { RESERVED_IMAGE, type VehicleImage as VehicleImageData } from "@/lib/vehicles-v2";

type Props = {
  image?: VehicleImageData;
  /** Nombre visible, solo para el texto del placeholder cuando no hay foto. */
  name: string;
  /** Primera imagen visible de la página: carga eager y con prioridad alta. */
  priority?: boolean;
  className?: string;
};

/**
 * Foto del modelo con el espacio reservado por CSS (`aspect-[3/2]`) y por
 * atributos width/height: no genera CLS aunque la imagen tarde o no exista.
 * Sin foto (Yaris Cross) muestra un placeholder del mismo tamaño.
 */
export function VehicleImage({
  image,
  name,
  priority = false,
  className = "",
}: Props) {
  const url = image?.url ?? null;

  return (
    <div
      className={`relative aspect-[3/2] w-full overflow-hidden rounded-[8px] border border-line bg-accent-soft ${className}`}
    >
      {url ? (
        // Export estático: la foto vive en la URL de la ficha v2 (Commons).
        // El marco 3:2 ya reserva el alto, así que la carga no mueve el layout.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={url}
          alt={image?.alt ?? name}
          width={RESERVED_IMAGE.width}
          height={RESERVED_IMAGE.height}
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
