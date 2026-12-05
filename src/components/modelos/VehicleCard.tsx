import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { VehicleImage } from "@/components/modelos/VehicleImage";
import { formatRank, formatRegistrations } from "@/lib/vehicles";
import {
  currentSalesPeriod,
  formatListPriceRange,
  publishableImage,
  vehicleV2Name,
  type VehicleV2,
} from "@/lib/vehicles-v2";

type Props = {
  vehicle: VehicleV2;
  /** Primeras tarjetas del listado: se cargan sin lazy. */
  priority?: boolean;
  /** "full" para el listado, "compact" para modelos relacionados. */
  variant?: "full" | "compact";
};

export function VehicleCard({ vehicle, priority = false, variant = "full" }: Props) {
  const name = vehicleV2Name(vehicle);
  const image = publishableImage(vehicle);
  const period = currentSalesPeriod(vehicle);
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
          className="rounded-none border-0 border-b"
        />
        <span className="absolute left-3 top-3 rounded-[8px] bg-card px-2 py-1 font-mono text-xs font-semibold text-accent shadow-sm">
          {formatRank(period?.rank ?? null)}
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
              <dt className="text-muted">{period?.period_label ?? "Patentamientos"}</dt>
              <dd className="font-semibold text-ink">
                {formatRegistrations(period?.units ?? null)}
              </dd>
            </div>
            <div>
              <dt className="text-muted">Precio de lista</dt>
              <dd className="font-semibold text-ink">{formatListPriceRange(vehicle)}</dd>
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
