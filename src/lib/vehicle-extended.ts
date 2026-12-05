/**
 * Esquema v2.0.0 de fichas de modelo (Redactor SEO, 4/12/2026).
 * Los registros publicados viven en src/data/vehicle-extended.json.
 * El ejemplo de Ford Territory está en vehicle-extended.example.json y solo
 * se fusiona en previews: el esquema lo entrega como ejemplo y pide
 * recontraverificar los precios antes de publicar.
 */

export const VEHICLE_SCHEMA_VERSION = "2.0.0";

export const SITE_DISCLAIMER =
  "PatenteArba (Patente PBA) es un sitio independiente. No pertenece a ARBA ni a ningún organismo oficial. Esta ficha es orientativa: la liquidación vigente es la de ARBA. El precio de lista no es la valuación fiscal.";

export const VALUATION_CTA =
  "Consultá la valuación en tu boleta ARBA y estimá acá abajo";

export type CurrencyCode = "ARS";
export type VerificationStatus = "verified" | "a_verificar" | "no_aplica";

export type SourceType =
  | "arba"
  | "ley_impositiva"
  | "codigo_fiscal"
  | "dnrpa"
  | "acara_siomaa"
  | "acara_valores"
  | "terminal_oficial"
  | "press_oficial"
  | "wikimedia"
  | "gsc"
  | "otro";

export interface CitedSource {
  id: string;
  name: string;
  url: string;
  type: SourceType;
  used_for: string;
  accessed_at: string;
  published_at: string | null;
  notes: string | null;
}

export interface MoneyAmount {
  amount: number | null;
  currency: CurrencyCode;
  as_of: string | null;
  source_id: string | null;
  verification_status: VerificationStatus;
  verification_note: string | null;
}

export type FuelType =
  | "nafta"
  | "diesel"
  | "hibrido"
  | "hibrido_enchufable"
  | "electrico"
  | "gnc"
  | "otro";

export type TransmissionType =
  | "manual"
  | "automatica"
  | "cvt"
  | "dct"
  | "otra";

export type TractionType = "4x2_delantera" | "4x2_trasera" | "4x4" | "awd" | "otra";

export type TaxScaleCode =
  | "inciso_A"
  | "inciso_B_1_5"
  | "suntuario_deportivo"
  | "otra"
  | "a_verificar";

export type VehicleClassForTax =
  | "automovil_o_rural"
  | "pickup"
  | "camioneta"
  | "jeep"
  | "furgon"
  | "camion"
  | "otro"
  | "a_verificar";

export interface VehicleVersion {
  id: string;
  name: string;
  is_entry_version: boolean;
  is_current_range: boolean;
  model_year: number | null;
  engine: string | null;
  displacement_cc: number | null;
  power_cv: number | null;
  power_rpm: number | null;
  torque_nm: number | null;
  torque_rpm_from: number | null;
  torque_rpm_to: number | null;
  electric_power_cv: number | null;
  combined_power_cv: number | null;
  combined_torque_nm: number | null;
  battery_kwh: number | null;
  fuel: FuelType | null;
  fuel_label: string | null;
  transmission: TransmissionType | null;
  transmission_label: string | null;
  gears: number | null;
  traction: TractionType | null;
  list_price: MoneyAmount;
  notes: string | null;
}

export interface Dimensions {
  length_mm: number | null;
  width_mm_without_mirrors: number | null;
  width_mm_with_mirrors: number | null;
  height_mm: number | null;
  wheelbase_mm: number | null;
  trunk_l: number | null;
  fuel_tank_l: number | null;
  curb_weight_kg: number | number[] | null;
  gross_weight_kg: number | null;
  payload_kg: number | number[] | null;
  passengers: number | null;
  source_id: string | null;
  verification_status: VerificationStatus;
  verification_note: string | null;
}

export interface FeaturedEquipment {
  items: string[];
  source_id: string | null;
  verification_status: VerificationStatus;
  verification_note: string | null;
}

export interface Consumption {
  standard: string | null;
  urban_l_100km: number | null;
  extra_urban_l_100km: number | null;
  combined_l_100km: number | null;
  electric_range_km: number | null;
  source_id: string | null;
  as_of: string | null;
  verification_status: VerificationStatus;
  verification_note: string | null;
}

export interface FiscalValuation {
  year_from: number;
  year_to: number;
  version_id: string | null;
  fiscal_year: number;
  value: MoneyAmount;
  methodology: string;
}

export interface EstimatedAnnualTax {
  fiscal_year: number;
  version_id: string | null;
  vehicle_year: number | null;
  tax_scale: TaxScaleCode;
  taxable_base: MoneyAmount;
  annual_tax: MoneyAmount;
  installment_amount: MoneyAmount;
  installments: number;
  methodology: string;
  disclaimer: string;
}

export interface TaxProfile {
  vehicle_class: VehicleClassForTax;
  default_scale: TaxScaleCode;
  eligible_for_economic_use_1_5: boolean;
  economic_use_rule_summary: string;
  legal_basis: string;
  warning: string;
}

export interface ProConItem {
  text: string;
  source_id: string | null;
}

export interface FaqItem {
  question: string;
  answer: string;
  source_ids: string[];
}

export interface SalesPeriod {
  period_label: string;
  period_start: string;
  period_end: string;
  rank: number | null;
  units: number | null;
  market_share_pct: number | null;
  source_id: string;
  universe: string;
  verification_status: VerificationStatus;
  verification_note: string | null;
}

export type ImageLicense =
  | "cc-by-4.0"
  | "cc-by-sa-4.0"
  | "cc-by-sa-2.0"
  | "cc-by-3.0"
  | "cc0"
  | "prensa_oficial"
  | "otra"
  | "a_verificar";

export interface VehicleImageV2 {
  url: string | null;
  page_url: string | null;
  author: string | null;
  license: ImageLicense;
  license_url: string | null;
  attribution_html: string | null;
  source_name: string | null;
  alt: string;
  represents_argentine_market_spec: boolean | null;
  notes: string | null;
  verification_status: VerificationStatus;
}

export interface RelatedModel {
  slug: string;
  relationship: "misma_marca" | "mismo_segmento" | "misma_clase_fiscal" | "alternativa";
  reason: string;
}

export interface VehicleV2 {
  id: string;
  brand: string;
  model: string;
  slug: string;
  body_type: string;
  origin: string;
  seo_title: string;
  meta_description: string;
  short_description: string;
  cta: string;
  versions: VehicleVersion[];
  dimensions: Dimensions;
  featured_equipment: FeaturedEquipment;
  consumption: Consumption;
  tax_profile: TaxProfile;
  fiscal_valuations: FiscalValuation[];
  estimated_annual_taxes: EstimatedAnnualTax[];
  pros: ProConItem[];
  cons: ProConItem[];
  faq: FaqItem[];
  sales_periods: SalesPeriod[];
  image: VehicleImageV2;
  related_models: RelatedModel[];
  sources: CitedSource[];
  updated: string;
  updated_by: string | null;
}

export interface VehicleExtendedFile {
  schema_version: string;
  vehicles: Record<string, VehicleV2>;
}

const arsFormatter = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat("es-AR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatArs(amount: number): string {
  return arsFormatter.format(amount);
}

export function formatIsoDate(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return dateFormatter.format(date);
}

/** Monto publicable: solo si está verificado y no es null. */
export function verifiedAmount(money: MoneyAmount | null | undefined): number | null {
  if (!money || money.verification_status !== "verified" || money.amount == null) return null;
  return money.amount;
}

export function formatMeasure(
  value: number | number[] | null | undefined,
  suffix = "",
): string | null {
  if (value == null) return null;
  if (Array.isArray(value)) {
    const nums = value.filter((item) => typeof item === "number" && Number.isFinite(item));
    if (nums.length === 0) return null;
    const min = Math.min(...nums);
    const max = Math.max(...nums);
    return min === max ? `${min}${suffix}` : `${min}–${max}${suffix}`;
  }
  if (!Number.isFinite(value)) return null;
  return `${value}${suffix}`;
}

const TRACTION_LABEL: Record<TractionType, string> = {
  "4x2_delantera": "4x2 delantera",
  "4x2_trasera": "4x2 trasera",
  "4x4": "4x4",
  awd: "AWD",
  otra: "Otra",
};

export function tractionLabel(traction: TractionType | null): string | null {
  if (!traction) return null;
  return TRACTION_LABEL[traction] ?? null;
}

export function sourceById(
  sources: CitedSource[],
  id: string | null | undefined,
): CitedSource | undefined {
  if (!id) return undefined;
  return sources.find((source) => source.id === id);
}

export function entryVersion(vehicle: VehicleV2): VehicleVersion | undefined {
  return vehicle.versions.find((version) => version.is_entry_version) ?? vehicle.versions[0];
}

export function latestSalesPeriod(vehicle: VehicleV2): SalesPeriod | undefined {
  return [...vehicle.sales_periods].sort((a, b) => b.period_end.localeCompare(a.period_end))[0];
}

export function verifiedListPrices(vehicle: VehicleV2): number[] {
  return vehicle.versions.flatMap((version) => {
    const amount = verifiedAmount(version.list_price);
    return amount == null ? [] : [amount];
  });
}

export function hasVerifiedTaxAmount(vehicle: VehicleV2): boolean {
  const fiscal = vehicle.fiscal_valuations.some((item) => verifiedAmount(item.value) != null);
  const tax = vehicle.estimated_annual_taxes.some(
    (item) =>
      verifiedAmount(item.taxable_base) != null ||
      verifiedAmount(item.annual_tax) != null ||
      verifiedAmount(item.installment_amount) != null,
  );
  return fiscal || tax;
}
