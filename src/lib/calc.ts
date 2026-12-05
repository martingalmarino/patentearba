/**
 * Calculadora del impuesto a los Automotores de ARBA (Provincia de Buenos Aires).
 *
 * Fuentes normativas (ejercicio fiscal 2026):
 * - Ley 15.558 (Impositiva 2026), Boletín Oficial PBA 15/12/2025:
 *   art. 33 inc. A (escala), art. 34 (municipalización 1990-2015),
 *   art. 35 (coeficiente 0,95 sobre valores ACARA para usados),
 *   art. 37 (bonificaciones).
 * - Resolución 39/2026 del Ministerio de Economía de la PBA (30/01/2026):
 *   15% por pago anual / 10% por buen cumplimiento, no acumulables.
 * - ARBA, "Determinación del impuesto automotor":
 *   https://www.arba.gov.ar/archivos/Publicaciones/determinacionimpuestoautomotor.pdf
 * - RN ARBA 6/2026: 10 cuotas mensuales para vehículos automotores.
 */

export type VehicleType = "auto" | "moto";

export type TaxBracket = {
  name: string;
  max: number;
  base: number;
  rate: number;
  floor: number;
};

export const TAX_YEAR = 2026;

/** Ley 15.558, art. 33 inc. A: modelos-año 2026 a 2016 inclusive. */
export const ARBA_MIN_MODEL_YEAR = 2016;
/** Ley 15.558, art. 34: modelos-año 1990 a 2015 transferidos a los municipios. */
export const MUNICIPAL_MIN_MODEL_YEAR = 1990;
export const MUNICIPAL_MAX_MODEL_YEAR = 2015;

/** Ley 15.558, art. 35: coeficiente sobre el valor ACARA/valuación fiscal de usados. */
export const USED_BASE_COEFFICIENT = 0.95;

/**
 * Pendiente de confirmar con una boleta real qué número publica ARBA.
 * true: el valor cargado es la valuación fiscal y se aplica el art. 35
 * (× USED_BASE_COEFFICIENT). El resultado avisa que, si la boleta ya muestra
 * la base imponible, el monto real puede ser mayor.
 * false: el valor cargado ya es la base imponible. No se aplica el coeficiente
 * y no se muestra el aviso. Para confirmar lo contrario, cambiá solo esta constante.
 */
export const TREAT_INPUT_AS_FISCAL_VALUE = true;

export const BASE_INPUT_NOTICE = `Este cálculo aplica el art. 35 (valuación fiscal × ${USED_BASE_COEFFICIENT
  .toString()
  .replace(".", ",")}). Si la boleta o la consulta de ARBA ya muestra la base imponible, el monto real puede ser algo mayor.`;

/** Resolución 39/2026 (Min. Economía PBA), art. 1: pago anual hasta el vto. de la cuota 1. */
export const ANNUAL_DISCOUNT_RATE = 0.15;
/** Resolución 39/2026, art. 2: buen cumplimiento, sobre el monto de cada cuota. */
export const COMPLIANCE_DISCOUNT_RATE = 0.1;
/** RN ARBA 6/2026: 10 cuotas mensuales (marzo a diciembre 2026). */
export const INSTALLMENTS = 10;

/** Ley 15.558, art. 33 inc. A (autos, rurales, autoambulancias y autos fúnebres). */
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
 * - "arba": modelos-año 2016 a 2026 de autos (escala art. 33 inc. A).
 * - "municipal": modelos-año 1990 a 2015 (art. 34), los cobra el municipio.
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

/** Base imponible. Con el flag activo: valuación fiscal × 0,95 (art. 35). */
export function taxableBase(fiscalValue: number): number {
  const factor = TREAT_INPUT_AS_FISCAL_VALUE ? USED_BASE_COEFFICIENT : 1;
  return Math.round(fiscalValue * factor);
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

/** Los descuentos de la Res. 39/2026 NO son acumulables entre sí (art. 3). */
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
  result: TaxResult;
}): string {
  const rate = `${(input.result.bracket.rate * 100).toFixed(2)}%`;
  const opts = paymentOptions(input.result.tax);
  return [
    `Automóvil | Modelo-año: ${input.year}`,
    TREAT_INPUT_AS_FISCAL_VALUE
      ? `Valuación fiscal: ${moneyFormatter.format(input.fiscalValue)}`
      : `Valor cargado (ya es la base imponible): ${moneyFormatter.format(input.fiscalValue)}`,
    TREAT_INPUT_AS_FISCAL_VALUE
      ? `Base imponible (valuación x ${USED_BASE_COEFFICIENT.toString().replace(".", ",")}): ${moneyFormatter.format(input.taxBase)}`
      : `Base imponible: ${moneyFormatter.format(input.taxBase)}`,
    "",
    `Tramo aplicado: ${input.result.bracket.name}`,
    `Cuota fija: ${moneyFormatter.format(input.result.bracket.base)}`,
    `Alícuota sobre el excedente: ${rate}`,
    `Excedente sobre ${moneyFormatter.format(input.result.bracket.floor)}: ${moneyFormatter.format(input.result.excess)}`,
    "",
    `Cálculo: ${moneyFormatter.format(input.result.bracket.base)} + (${rate} x ${moneyFormatter.format(input.result.excess)})`,
    "",
    `Impuesto anual (sin descuentos): ${moneyFormatter.format(input.result.tax)}`,
    `Cuota (${INSTALLMENTS} cuotas): ${moneyFormatter.format(opts.installment)}`,
    `Cuota con 10% por buen cumplimiento: ${moneyFormatter.format(opts.installmentWithBonus)}`,
    `Pago anual con 15%: ${moneyFormatter.format(opts.annualWithDiscount)}`,
    "(los descuentos de 15% y 10% no se acumulan)",
  ].join("\n");
}
