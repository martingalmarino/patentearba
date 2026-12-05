/**
 * Fichas de modelo v2 (esquema 2.0.0, ver PR contenido/fichas-v2).
 *
 * Convive con src/lib/vehicles.ts (formato v1), que sigue alimentando el render
 * actual de /modelos/. Los datos v2 viven en src/data/vehicles-v2.json y se leen
 * por slug. Montos de valuación fiscal y patente: null + "a verificar" hasta tener
 * fuente oficial; nunca se reemplazan por el precio de lista.
 */
import vehiclesV2Data from "@/data/vehicles-v2.json";

/** schema_version del archivo de vehículos */
export const VEHICLE_SCHEMA_VERSION = "2.0.0";

/**
 * ARS es la moneda por defecto del dataset (valuación fiscal y casi todos los precios de lista).
 * USD se admite solo en MoneyAmount cuando la terminal publica el precio de lista en dólares
 * (caso BAIC Argentina). Nunca se convierte a pesos.
 */
export type CurrencyCode = "ARS" | "USD";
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
  id: string;                 // OBL, estable (ej. "ford-cotizacion-territory-2026-12")
  name: string;               // OBL
  url: string;                // OBL
  type: SourceType;           // OBL
  used_for: string;           // OBL, qué campo(s) respalda
  accessed_at: string;        // OBL, fecha de consulta YYYY-MM-DD
  published_at: string | null; // OPC, si la fuente tiene fecha propia
  notes: string | null;       // OPC
}

export interface MoneyAmount {
  amount: number | null;      // OBL (null si a verificar)
  currency: CurrencyCode;     // OBL, siempre "ARS"
  as_of: string | null;       // COND si amount !== null
  source_id: string | null;   // COND si amount !== null
  verification_status: VerificationStatus; // OBL
  verification_note: string | null;        // COND si no está verificado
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
  | "inciso_A"          // automóviles, rurales, etc. (escala progresiva)
  | "inciso_B_1_5"      // 1,5% condicionado a uso económico
  | "suntuario_deportivo"
  | "otra"
  | "a_verificar";

export type VehicleClassForTax =
  | "automovil_o_rural" // inciso A (incluye SUV/crossover de pasajeros)
  | "pickup"
  | "camioneta"
  | "jeep"
  | "furgon"
  | "camion"
  | "otro"
  | "a_verificar";

export interface VehicleVersion {
  id: string;                 // OBL, ej. "territory-sel-18-ecoboost"
  name: string;               // OBL, nombre comercial (SEL, Trend Híbrida…)
  is_entry_version: boolean;  // OBL
  is_current_range: boolean;  // OBL, si sigue a la venta en la fecha de la ficha
  model_year: number | null;  // OPC
  engine: string | null;      // OBL preferible; null + nota si no se verificó
  displacement_cc: number | null; // OPC, solo si la ficha oficial lo declara en cm³
  power_cv: number | null;
  power_rpm: number | null;
  torque_nm: number | null;
  torque_rpm_from: number | null;
  torque_rpm_to: number | null;
  /** En híbridos, potencias combinadas y del motor eléctrico (oficiales). */
  electric_power_cv: number | null;
  combined_power_cv: number | null;
  combined_torque_nm: number | null;
  battery_kwh: number | null;
  fuel: FuelType | null;
  fuel_label: string | null;  // texto tal cual la ficha oficial
  transmission: TransmissionType | null;
  transmission_label: string | null;
  gears: number | null;
  traction: TractionType | null;
  list_price: MoneyAmount;    // OBL (el objeto; amount puede ser null)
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
  curb_weight_kg: number | number[] | null; // a veces la oficial declara un rango
  gross_weight_kg: number | null;
  payload_kg: number | number[] | null;
  passengers: number | null;
  source_id: string | null;
  verification_status: VerificationStatus;
  verification_note: string | null;
}

export interface FeaturedEquipment {
  items: string[];            // OBL al menos 3 ítems verificados, o array vacío + nota
  source_id: string | null;
  verification_status: VerificationStatus;
  verification_note: string | null;
}

export interface Consumption {
  standard: string | null;    // ej. "ciclo de homologación declarado por la terminal"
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
  year_from: number;          // OBL, modelo-año desde
  year_to: number;            // OBL, modelo-año hasta (igual a from si es un solo año)
  version_id: string | null;  // COND, si la valuación es por versión
  fiscal_year: number;        // OBL, año fiscal ARBA (ej. 2026)
  value: MoneyAmount;         // amount null si a verificar
  methodology: string;        // OBL, texto corto de cómo se obtuvo o por qué falta
}

export interface EstimatedAnnualTax {
  fiscal_year: number;
  version_id: string | null;
  vehicle_year: number | null;
  tax_scale: TaxScaleCode;
  taxable_base: MoneyAmount;
  annual_tax: MoneyAmount;    // null si no hay base verificada
  installment_amount: MoneyAmount; // anual / 10 en 2026, solo si annual_tax está verificado
  installments: number;       // 10 en 2026, según Ley Impositiva
  methodology: string;
  disclaimer: string;
}

export interface TaxProfile {
  vehicle_class: VehicleClassForTax; // OBL
  default_scale: TaxScaleCode;       // OBL (para pick-ups, "inciso_A")
  eligible_for_economic_use_1_5: boolean; // OBL, true solo en clase B potencial
  economic_use_rule_summary: string; // OBL si eligible_for_economic_use_1_5
  legal_basis: string;               // OBL, cita art. 33 / RN 54/14
  warning: string;                   // OBL, visible en ficha
}

export interface ProConItem {
  text: string;               // OBL, factual, sin montos inventados
  source_id: string | null;
}

export interface FaqItem {
  question: string;           // OBL
  answer: string;             // OBL; sin montos no verificados
  source_ids: string[];
}

export interface SalesPeriod {
  period_label: string;       // OBL, ej. "2025" o "enero-noviembre 2026"
  period_start: string;       // OBL, YYYY-MM-DD
  period_end: string;         // OBL
  rank: number | null;
  units: number | null;
  market_share_pct: number | null;
  source_id: string;          // OBL si units o rank no son null
  universe: string;           // OBL, ej. "livianos (automóviles + comerciales livianos) SIOMAA/ACARA"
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

export interface VehicleImage {
  url: string | null;         // OBL el objeto; no publicar ficha con imagen sin licencia clara
  page_url: string | null;    // página de archivo (Commons) o de la nota de prensa
  author: string | null;
  license: ImageLicense;
  license_url: string | null;
  attribution_html: string | null; // texto listo para el pie de foto
  source_name: string | null;
  alt: string;                // OBL, descriptivo, sin keyword stuffing
  represents_argentine_market_spec: boolean | null;
  notes: string | null;
  verification_status: VerificationStatus;
}

export interface RelatedModel {
  slug: string;               // OBL, slug existente o propuesto
  relationship: "misma_marca" | "mismo_segmento" | "misma_clase_fiscal" | "alternativa";
  reason: string;             // OBL, una línea
}

export interface VehicleV2 {
  id: string;                 // OBL
  brand: string;              // OBL
  model: string;              // OBL
  slug: string;               // OBL, inmutable salvo 301
  body_type: string;          // OBL, editorial (SUV mediano, pick-up, etc.)
  origin: string;             // OBL
  seo_title: string;          // OBL
  meta_description: string;   // OBL
  short_description: string;  // OBL, 2-4 oraciones, original
  cta: string;                // OBL
  versions: VehicleVersion[]; // OBL, al menos la de entrada si está verificada
  dimensions: Dimensions;     // OBL el objeto
  featured_equipment: FeaturedEquipment;
  consumption: Consumption;
  tax_profile: TaxProfile;    // OBL
  fiscal_valuations: FiscalValuation[]; // puede ser [] si todo está a verificar
  estimated_annual_taxes: EstimatedAnnualTax[];
  pros: ProConItem[];         // meta: 3-5
  cons: ProConItem[];         // meta: 3-5
  faq: FaqItem[];             // meta: 4-6, alimenta FAQPage
  sales_periods: SalesPeriod[];
  image: VehicleImage;
  related_models: RelatedModel[]; // 3-5
  sources: CitedSource[];     // OBL, al menos las usadas en la ficha
  updated: string;            // OBL, fecha de última revisión editorial
  updated_by: string | null;
}

export interface VehiclesDatasetV2 {
  schema_version: string;
  dataset: {
    name: string;
    generated_at: string;
    currency: CurrencyCode;
    market: string;
    tax_jurisdiction: string;
    tax_year: number;
    selection_method: string;
    price_definition: string;
    valuation_definition: string;
    implementation_note: string;
    site_disclaimer: string;
    installments_current_year: number;
    arba_scale_passenger_cars: {
      fiscal_year: number;
      legal_basis: string;
      brackets: {
        from: number;
        to: number | null;
        fixed_fee: number;
        marginal_rate: number;
      }[];
    };
  };
  vehicles: VehicleV2[];
  sources: CitedSource[]; // catálogo global, referenciado por source_id
}

const data = vehiclesV2Data as unknown as VehiclesDatasetV2;

export const vehiclesV2Dataset = data.dataset;
export const vehiclesV2Sources = data.sources;

export function getAllVehiclesV2(): VehicleV2[] {
  return data.vehicles;
}

export function getVehicleV2(slug: string): VehicleV2 | undefined {
  return data.vehicles.find((vehicle) => vehicle.slug === slug);
}

/** Resuelve un source_id contra las fuentes de la ficha o el catálogo global. */
export function getV2Source(
  vehicle: VehicleV2,
  sourceId: string | null,
): CitedSource | undefined {
  if (!sourceId) return undefined;
  return (
    vehicle.sources.find((source) => source.id === sourceId) ??
    data.sources.find((source) => source.id === sourceId)
  );
}

/** Versión de entrada declarada en la ficha (o la primera, si no hay marca). */
export function getEntryVersion(vehicle: VehicleV2): VehicleVersion | undefined {
  return (
    vehicle.versions.find((version) => version.is_entry_version) ??
    vehicle.versions[0]
  );
}
