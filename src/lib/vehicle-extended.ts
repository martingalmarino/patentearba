/**
 * Datos ampliados de cada ficha de modelo (los define el Redactor SEO Senior).
 *
 * Contrato: TODO es opcional. Cada sección de la ficha solo se muestra si tiene
 * datos; no hay placeholders visibles en producción. Los valores viven en
 * src/data/vehicle-extended.json, indexados por `vehicle.id` (ej. "toyota-hilux").
 *
 * Es una propuesta de esquema: cuando llegue el definitivo se ajustan los tipos
 * y el componente <ExtendedSections /> sin tocar el resto de la plantilla.
 */

export type VehicleVersion = {
  /** Nombre comercial de la versión, ej. "SRX 4x4 AT". */
  name: string;
  engine?: string;
  transmission?: string;
  traction?: string;
  /** Precio de lista en ARS. Solo con fuente y fecha reales. */
  price_ars?: number | null;
  price_date?: string;
  /** Aclaraciones cortas (equipamiento destacado, etc.). */
  notes?: string;
};

export type VehicleCostItem = {
  label: string;
  value: string;
  note?: string;
};

export type VehicleFaq = {
  question: string;
  answer: string;
};

export type VehiclePatenteSection = {
  intro?: string;
  /** Puntos a tener en cuenta para la patente de este modelo (clasificación, año, etc.). */
  notes?: string[];
};

export type VehicleExtended = {
  /** Fecha ISO (YYYY-MM-DD) de la última revisión editorial. */
  updated_at?: string;
  /** Resumen del modelo: uno o más párrafos. */
  overview?: string[];
  /** "Lo que tenés que saber": 3 a 5 puntos clave. */
  highlights?: string[];
  versions?: VehicleVersion[];
  pros?: string[];
  cons?: string[];
  /** Costos de tenencia: consumo, seguro, service, etc. */
  ownership?: VehicleCostItem[];
  patente?: VehiclePatenteSection;
  /** Si hay FAQs reales, la ficha emite FAQPage JSON-LD. */
  faqs?: VehicleFaq[];
  /** Slugs de modelos comparables (competidores directos). */
  related_slugs?: string[];
  /** Fuentes específicas del modelo. */
  sources?: { name: string; url: string }[];
};
