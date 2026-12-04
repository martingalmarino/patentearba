import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { VehicleImage } from "@/components/modelos/VehicleImage";
import {
  type Vehicle,
  formatPriceRange,
  formatRank,
  formatRegistrations,
  getVehicleImage,
  vehicleDisplayName,
} from "@/lib/vehicles";

type Props = {
  vehicle: Vehicle;
  /** Primeras tarjetas del listado: se cargan sin lazy. */
  priority?: boolean;
  /** "full" para el listado, "compact" para "Otros modelos". */
  variant?: "full" | "compact";
};

export function VehicleCard({ vehicle, priority = false, variant = "full" }: Props) {
  const name = vehicleDisplayName(vehicle);
  const image = getVehicleImage(vehicle);
  const full = variant === "full";

  return (
    <Link
      href={`/modelos/${vehicle.slug}/`}
      className="group flex h-full flex-col overflow-hidden rounded-[8px] border border-line bg-card transition-colors hover:border-accent"
    >
      <div className="relative">
        <VehicleImage
          image={image}
          name={name}
          priority={priority}
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 92vw"
          className="rounded-none border-0 border-b"
        />
        <span className="absolute left-3 top-3 rounded-[8px] bg-card px-2 py-1 font-mono text-xs font-semibold text-accent shadow-sm">
          {formatRank(vehicle.sales.rank_2026_ytd)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-lg font-semibold tracking-tight text-ink group-hover:text-accent">
          {name}
        </h3>
        <p className="mt-1 text-sm text-muted">
          {vehicle.body_type} · {vehicle.origin}
        </p>
        {full ? (
          <dl className="mt-4 grid gap-2 border-t border-line pt-3 text-sm">
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-muted">Patentamientos ene-ago 2026</dt>
              <dd className="font-semibold text-ink">
                {formatRegistrations(vehicle.sales.registrations_2026_through_august)}
              </dd>
            </div>
            <div>
              <dt className="text-muted">Precio de lista</dt>
              <dd className="font-semibold text-ink">{formatPriceRange(vehicle)}</dd>
            </div>
          </dl>
        ) : null}
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-accent">
          Ver ficha y estimar patente
          <ArrowRight
            size={14}
            className="transition-transform group-hover:translate-x-0.5"
            aria-hidden
          />
        </span>
      </div>
    </Link>
  );
}
