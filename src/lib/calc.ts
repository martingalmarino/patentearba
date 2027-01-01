/**
 * Calculadora del impuesto a los Automotores de ARBA (Provincia de Buenos Aires).
 *
 * Fuentes normativas (ejercicio fiscal 2027):
 * - Ley 15.762 (Impositiva 2027), sancionada el 17/12/2026, promulgada por
 *   Decreto 2671/2026 y publicada en el Boletín Oficial PBA N° 30.389 del
 *   30/12/2026: https://normas.gba.gob.ar/ar-b/ley/2026/15762/644327
 *   art. 33 inc. A (escala, modelos-año 2027 a 2017; mismos tramos, cuotas
 *   fijas y alícuotas que la Ley 15.558 de 2026), art. 34 (municipalización
 *   1990-2016), art. 35 (base imponible = valores ACARA × 0,95 en usados),
 *   art. 37 (bonificaciones de entre 10% y 35%, a definir por el Ministerio
 *   de Economía), art. 111 (actualización de cuotas por IPC GBA).
 *   No hay coeficiente 0,80 para 0 km. El primer año se toma la factura
 *   de venta (Código Fiscal, art. 228).
 * - Descuentos 2027: al 01/01/2027 no hay resolución publicada. Se muestran
 *   como referencia los de 2026 (Resolución 39/2026 del Ministerio de
 *   Economía de la PBA, 30/01/2026): 15% pago anual / 10% buen cumplimiento,
 *   no acumulables. A verificar para 2027.
 * - Cuotas y calendario 2027: al 01/01/2027 ARBA no publicó la resolución.
 *   Las 10 cuotas son las de 2026 (RN ARBA 6/2026). A verificar para 2027.
 * - ARBA, "Determinación del impuesto automotor":
 *   https://www.arba.gov.ar/archivos/Publicaciones/determinacionimpuestoautomotor.pdf
 */

export type VehicleType = "auto" | "moto";

export type TaxBracket = {
  name: string;
  max: number;
  base: number;
  rate: number;
  floor: number;
};

export const TAX_YEAR = 2027;

/** Ley 15.762, art. 33 inc. A: modelos-año 2027 a 2017 inclusive. */
export const ARBA_MIN_MODEL_YEAR = 2017;
/** Ley 15.762, art. 34: modelos-año 1990 a 2016 transferidos a los municipios en 2027. */
export const MUNICIPAL_MIN_MODEL_YEAR = 1990;
export const MUNICIPAL_MAX_MODEL_YEAR = 2016;

/**
 * Ley 15.762, art. 35 (igual que la Ley 15.558): la base imponible es la valuación fiscal (o el valor
 * ACARA de la versión y el modelo-año) × 0,95. No es el precio de lista ni el
 * de mercado. La ley no fija un coeficiente 0,80 para 0 km.
 */
export const USED_BASE_COEFFICIENT = 0.95;

/** Referencia 2026. Resolución 39/2026 (Min. Economía PBA), art. 1: pago anual hasta el vto. de la cuota 1. Porcentaje 2027 a verificar. */
export const ANNUAL_DISCOUNT_RATE = 0.15;
/** Referencia 2026. Resolución 39/2026, art. 2: buen cumplimiento, sobre el monto de cada cuota. Porcentaje 2027 a verificar. */
export const COMPLIANCE_DISCOUNT_RATE = 0.1;
/** Referencia 2026. RN ARBA 6/2026: 10 cuotas mensuales (marzo a diciembre 2026). Cantidad de cuotas 2027 a verificar. */
export const INSTALLMENTS = 10;

/** Ley 15.762, art. 33 inc. A (autos, rurales, autoambulancias y autos fúnebres), ejercicio 2027. */
export const TAX_BRACKETS: TaxBracket[] = [
  { name: "Hasta $14.100.000", max: 14_100_000, base: 0, rate: 0.01, floor: 0 },
  {
    name: "$14.100.001 - $18.700.000",
    max: 18_700_000,
    base: 141_000,
    rate: 0.02,
    floor: 14_100_000,
  },
  {
    name: "$18.700.001 - $26.100.000",
    max: 26_100_000,
    base: 233_000,
    rate: 0.03,
    floor: 18_700_000,
  },
  {
    name: "$26.100.001 - $53.900.000",
    max: 53_900_000,
    base: 455_000,
    rate: 0.04,
    floor: 26_100_000,
  },
  {
    name: "Más de $53.900.000",
    max: Number.POSITIVE_INFINITY,
    base: 1_567_000,
    rate: 0.045,
    floor: 53_900_000,
  },
];

export const moneyFormatter = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

export const numberFormatter = new Intl.NumberFormat("es-AR");

export function parseMoney(input: string): number {
  const cleaned = String(input || "").replace(/[^\d]/g, "");
  if (!cleaned) return Number.NaN;
  return Number(cleaned);
}

export function formatNumber(value: number): string {
  return numberFormatter.format(value);
}

/**
 * Quién cobra / si esta herramienta puede calcular el impuesto.
 * - "arba": modelos-año 2017 a 2027 de autos (escala art. 33 inc. A).
 * - "municipal": modelos-año 1990 a 2016 (art. 34), los cobra el municipio.
 * - "moto": el art. 33 no tiene categoría de motocicletas.
 * - "out-of-range": modelos anteriores a 1990, la ley no los incluye en la escala.
 */
export type Jurisdiction = "arba" | "municipal" | "moto" | "out-of-range";

export function classifyVehicle(type: VehicleType, year: number): Jurisdiction {
  if (type === "moto") return "moto";
  if (year >= ARBA_MIN_MODEL_YEAR) return "arba";
  if (year >= MUNICIPAL_MIN_MODEL_YEAR && year <= MUNICIPAL_MAX_MODEL_YEAR) {
    return "municipal";
  }
  return "out-of-range";
}

/**
 * Base imponible (art. 35).
 * Por defecto el monto es valuación fiscal o valor ACARA y se multiplica por 0,95.
 * Si inputIsTaxBase, el monto cargado ya es la base y no se aplica el coeficiente.
 * El año del vehículo no cambia el factor: un 0 km tampoco usa 0,80.
 */
export function taxableBase(amount: number, inputIsTaxBase = false): number {
  const factor = inputIsTaxBase ? 1 : USED_BASE_COEFFICIENT;
  return Math.round(amount * factor);
}

export type TaxResult = {
  bracket: TaxBracket;
  excess: number;
  tax: number;
};

/** Aplica la escala del art. 33 inc. A sobre la BASE IMPONIBLE. */
export function calculateTax(taxBase: number): TaxResult {
  const bracket =
    TAX_BRACKETS.find((item) => taxBase <= item.max) ??
    TAX_BRACKETS[TAX_BRACKETS.length - 1];
  const excess = Math.max(0, taxBase - bracket.floor);
  const tax = bracket.base + bracket.rate * excess;
  return { bracket, excess, tax };
}

export type PaymentOptions = {
  /** Impuesto anual sin descuentos. */
  annualTax: number;
  /** Total pagando todo el año hasta el vto. de la cuota 1 (-15%). */
  annualWithDiscount: number;
  annualSaving: number;
  /** Cuota mensual sin descuento (impuesto / 10). */
  installment: number;
  /** Cuota mensual pagada en término con buen cumplimiento (-10%). */
  installmentWithBonus: number;
  /** Total de las 10 cuotas con buen cumplimiento. */
  installmentsTotalWithBonus: number;
};

/** Los descuentos de la Res. 39/2026 (2026) NO son acumulables entre sí (art. 3). */
export function paymentOptions(annualTax: number): PaymentOptions {
  const installment = annualTax / INSTALLMENTS;
  const installmentWithBonus = installment * (1 - COMPLIANCE_DISCOUNT_RATE);
  return {
    annualTax,
    annualWithDiscount: annualTax * (1 - ANNUAL_DISCOUNT_RATE),
    annualSaving: annualTax * ANNUAL_DISCOUNT_RATE,
    installment,
    installmentWithBonus,
    installmentsTotalWithBonus: installmentWithBonus * INSTALLMENTS,
  };
}

export function describeCalculation(input: {
  year: number;
  fiscalValue: number;
  taxBase: number;
  inputIsTaxBase: boolean;
  result: TaxResult;
}): string {
  const rate = `${(input.result.bracket.rate * 100).toFixed(2)}%`;
  const opts = paymentOptions(input.result.tax);
  const coefficient = USED_BASE_COEFFICIENT.toString().replace(".", ",");
  const baseLine = input.inputIsTaxBase
    ? `Base imponible = ${moneyFormatter.format(input.fiscalValue)} (el monto cargado ya es la base imponible)`
    : `Base imponible = ${moneyFormatter.format(input.fiscalValue)} × ${coefficient} = ${moneyFormatter.format(input.taxBase)}`;
  return [
    `Automóvil | Modelo-año: ${input.year}`,
    input.inputIsTaxBase
      ? `Monto cargado (ya es la base imponible): ${moneyFormatter.format(input.fiscalValue)}`
      : `Valuación fiscal o valor ACARA: ${moneyFormatter.format(input.fiscalValue)}`,
    baseLine,
    "",
    `Tramo aplicado: ${input.result.bracket.name}`,
    `Cuota fija: ${moneyFormatter.format(input.result.bracket.base)}`,
    `Alícuota sobre el excedente: ${rate}`,
    `Excedente sobre ${moneyFormatter.format(input.result.bracket.floor)}: ${moneyFormatter.format(input.result.excess)}`,
    "",
    `Cálculo: ${moneyFormatter.format(input.result.bracket.base)} + (${rate} x ${moneyFormatter.format(input.result.excess)})`,
    "",
    `Impuesto anual (sin descuentos): ${moneyFormatter.format(input.result.tax)}`,
    `Escala ${TAX_YEAR}: Ley 15.762 (Impositiva 2027), art. 33 inc. A`,
    `Cuota de referencia (${INSTALLMENTS} cuotas, esquema 2026; cuotas 2027 a verificar): ${moneyFormatter.format(opts.installment)}`,
    `Cuota con 10% por buen cumplimiento (descuento 2026, a verificar para 2027): ${moneyFormatter.format(opts.installmentWithBonus)}`,
    `Pago anual con 15% (descuento 2026, a verificar para 2027): ${moneyFormatter.format(opts.annualWithDiscount)}`,
    "(los descuentos de 15% y 10% de 2026 no se acumulaban)",
  ].join("\n");
}
