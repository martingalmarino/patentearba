import type { VehicleExtended } from "@/lib/vehicle-extended";

/**
 * DATOS DE EJEMPLO SOLO PARA LA MAQUETA. No son datos reales: todo texto lleva
 * "[Ejemplo]" y no hay precios ni cifras. Se usan solo en previews de Vercel o
 * con EXTENDED_SAMPLE=1; en producción nunca se renderizan.
 * Se borra este archivo cuando llegue el esquema real del Redactor SEO.
 */
const sample: VehicleExtended = {
  updated_at: "2026-12-04",
  overview: [
    "[Ejemplo] Acá va el resumen editorial del modelo: para quién es, en qué se destaca y cómo se ubica en su segmento.",
    "[Ejemplo] Segundo párrafo opcional con contexto de mercado y de uso en la Provincia de Buenos Aires.",
  ],
  highlights: [
    "[Ejemplo] Punto clave 1 sobre el modelo.",
    "[Ejemplo] Punto clave 2 sobre el modelo.",
    "[Ejemplo] Punto clave 3 sobre el modelo.",
  ],
  versions: [
    {
      name: "[Ejemplo] Versión A",
      engine: "[Ejemplo] Motor",
      transmission: "[Ejemplo] Transmisión",
      traction: "[Ejemplo] Tracción",
      notes: "[Ejemplo] Equipamiento destacado",
    },
    {
      name: "[Ejemplo] Versión B",
      engine: "[Ejemplo] Motor",
      transmission: "[Ejemplo] Transmisión",
      traction: "[Ejemplo] Tracción",
    },
  ],
  pros: ["[Ejemplo] Ventaja 1", "[Ejemplo] Ventaja 2", "[Ejemplo] Ventaja 3"],
  cons: ["[Ejemplo] A tener en cuenta 1", "[Ejemplo] A tener en cuenta 2"],
  ownership: [
    { label: "[Ejemplo] Consumo", value: "[Ejemplo] dato", note: "[Ejemplo] fuente" },
    { label: "[Ejemplo] Seguro", value: "[Ejemplo] dato" },
    { label: "[Ejemplo] Service", value: "[Ejemplo] dato" },
  ],
  patente: {
    intro:
      "[Ejemplo] Cómo se calcula la patente de este modelo: qué valuación fiscal usar y qué cambia según el año.",
    notes: ["[Ejemplo] Aclaración 1", "[Ejemplo] Aclaración 2"],
  },
  faqs: [
    {
      question: "[Ejemplo] ¿Pregunta frecuente 1 sobre este modelo?",
      answer: "[Ejemplo] Respuesta breve y verificable.",
    },
    {
      question: "[Ejemplo] ¿Pregunta frecuente 2 sobre este modelo?",
      answer: "[Ejemplo] Respuesta breve y verificable.",
    },
  ],
};

export const VEHICLE_EXTENDED_SAMPLE: Record<string, VehicleExtended> = {
  "toyota-hilux": sample,
  "fiat-cronos": sample,
};
