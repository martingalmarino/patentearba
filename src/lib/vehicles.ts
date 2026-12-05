import vehiclesData from "@/data/vehicles-top-sales-2025-2026.json";
import vehicleMediaData from "@/data/vehicle-media.json";
import { moneyFormatter, numberFormatter } from "@/lib/calc";

export type VehiclePriceReference = {
  /** null = a verificar (sin lista oficial fechada). */
  from: number | null;
  /** null = solo hay precio "desde" o una única versión con precio verificado. */
  to: number | null;
  entry_version: string;
  price_date: string;
  type: string;
  /** Por defecto ARS. USD solo si la terminal publica el precio en dólares (no se convierte). */
  currency?: "ARS" | "USD";
};

/** null = dato no verificado en fuente oficial (la ficha no lo muestra). */
export type VehicleTechnicalSpecs = {
  engine: string | null;
  displacement_cc: number | string | null;
  power_cv: number | string | null;
  torque_nm: number | string | null;
  fuel: string | null;
  transmission: string | null;
  traction: string | null;
  length_mm: number | string | null;
  trunk_l: number | null;
  cargo_capacity_kg: string | null;
  airbags: number | string | null;
};

export type VehicleSales = {
  rank_2025: number | null;
  registrations_2025: number | null;
  rank_2026_ytd: number | null;
  registrations_2026_ytd: number | null;
};

export type Vehicle = {
  id: string;
  brand: string;
  model: string;
  slug: string;
  body_type: string;
  origin: string;
  seo_title: string;
  meta_description: string;
  short_description: string;
  price_reference: VehiclePriceReference;
  technical_specs: VehicleTechnicalSpecs;
  sales: VehicleSales;
  cta: string;
};

/**
 * Foto del vehículo. Se guarda en src/data/vehicle-media.json (clave = vehicle.id)
 * para no mezclarla con el dataset editorial de ventas/precios.
 * `credit` y `license` son obligatorios: si falta alguno, la foto no se muestra.
 */
export type VehicleImage = {
  /** Ruta pública de la versión grande (WebP, `width` x `height`). */
  src: string;
  /** Versión chica (600 px de ancho) para listados y miniaturas. */
  srcSmall?: string;
  width: number;
  height: number;
  alt: string;
  /** Autor/a de la foto, tal como figura en la fuente. */
  credit: string;
  /** Nombre corto de la licencia, ej. "CC BY 4.0". */
  license: string;
  licenseUrl?: string;
  /** Página de origen (ej. Wikimedia Commons). */
  sourceUrl: string;
  /** true si se recortó/recomprimió la foto original (obligatorio declararlo). */
  modified?: boolean;
};

export type VehicleSource = {
  name: string;
  url: string;
  used_for: string;
};

export type VehiclesDatasetMeta = {
  name: string;
  generated_at: string;
  currency: string;
  market: string;
  tax_jurisdiction: string;
  selection_method: string;
  price_definition: string;
  implementation_note: string;
  arba_2026: {
    warning: string;
  };
  sales_updated_at?: string;
  sales_2025_label?: string;
  sales_2026_label?: string;
  sales_note?: string;
  prices_updated_at?: string;
  v2_data_file?: string;
};

const data = vehiclesData as {
  dataset: VehiclesDatasetMeta;
  vehicles: Vehicle[];
  sources: VehicleSource[];
};

const media = vehicleMediaData as Record<string, VehicleImage>;

export const vehiclesDataset = data.dataset;
export const vehicleSources = data.sources;

export function getAllVehicles(): Vehicle[] {
  return [...data.vehicles].sort((a, b) => {
    const rankA = a.sales.rank_2026_ytd ?? Number.POSITIVE_INFINITY;
    const rankB = b.sales.rank_2026_ytd ?? Number.POSITIVE_INFINITY;
    return rankA - rankB;
  });
}

export function getVehicle(slug: string): Vehicle | undefined {
  return data.vehicles.find((vehicle) => vehicle.slug === slug);
}

export function getVehicleImage(vehicle: Vehicle): VehicleImage | undefined {
  const image = media[vehicle.id];
  if (!image || !image.src || !image.credit || !image.license) return undefined;
  return image;
}

export type BodyFilterId = "suv" | "pickup" | "hatchback" | "sedan" | "utilitario" | "otro";

const BODY_FILTER_LABEL: Record<BodyFilterId, string> = {
  suv: "SUV",
  pickup: "Pick-up",
  hatchback: "Hatchback",
  sedan: "Sedán",
  utilitario: "Utilitario",
  otro: "Otros",
};

/** Grupo de filtro derivado de body_type. Un modelo nuevo no requiere código nuevo. */
export function bodyFilterId(bodyType: string): BodyFilterId {
  const value = bodyType.toLowerCase();
  if (value.includes("pick-up") || value.includes("pickup")) return "pickup";
  if (value.includes("furg") || value.includes("utilitario")) return "utilitario";
  if (value.includes("suv") || value.includes("crossover")) return "suv";
  if (value.includes("hatch")) return "hatchback";
  if (value.includes("sedán") || value.includes("sedan")) return "sedan";
  return "otro";
}

export function bodyFilterLabel(id: BodyFilterId): string {
  return BODY_FILTER_LABEL[id];
}

export function getPopularVehicles(limit = 6): Vehicle[] {
  return getAllVehicles().slice(0, limit);
}

export function getRelatedVehicles(slug: string, limit = 3): Vehicle[] {
  const all = getAllVehicles();
  const currentIndex = all.findIndex((vehicle) => vehicle.slug === slug);
  if (currentIndex < 0) return all.slice(0, limit);

  const related: Vehicle[] = [];
  for (let offset = 1; related.length < limit && offset < all.length; offset += 1) {
    const next = all[(currentIndex + offset) % all.length];
    if (next.slug !== slug) related.push(next);
  }
  return related;
}

export function vehicleDisplayName(vehicle: Vehicle): string {
  return `${vehicle.brand} ${vehicle.model}`;
}

export function isPickup(vehicle: Vehicle): boolean {
  return vehicle.body_type.toLowerCase().includes("pick-up");
}

export function priceFormatter(currency: "ARS" | "USD" = "ARS"): Intl.NumberFormat {
  if (currency === "USD") {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    });
  }
  return moneyFormatter;
}

export function formatPriceRange(vehicle: Vehicle): string {
  const { from, to, currency = "ARS" } = vehicle.price_reference;
  const fmt = priceFormatter(currency);
  if (from == null) return "A verificar";
  if (to == null || to === from) return `Desde ${fmt.format(from)}`;
  return `${fmt.format(from)} a ${fmt.format(to)}`;
}

export function formatRegistrations(value: number | null): string {
  if (value == null) return "Sin dato";
  return numberFormatter.format(value);
}

export const sales2026Label =
  data.dataset.sales_2026_label ?? "acumulado 2026";

export function formatRank(value: number | null): string {
  if (value == null) return "Sin ranking";
  return `#${value}`;
}
