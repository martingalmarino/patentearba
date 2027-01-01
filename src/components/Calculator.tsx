"use client";

import { Calculator as CalculatorIcon, Info } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { FormEvent, ReactNode, useState } from "react";
import {
  ANNUAL_DISCOUNT_RATE,
  COMPLIANCE_DISCOUNT_RATE,
  INSTALLMENTS,
  MUNICIPAL_MAX_MODEL_YEAR,
  MUNICIPAL_MIN_MODEL_YEAR,
  TAX_BRACKETS,
  TAX_YEAR,
  USED_BASE_COEFFICIENT,
  VehicleType,
  calculateTax,
  classifyVehicle,
  describeCalculation,
  formatNumber,
  moneyFormatter,
  parseMoney,
  paymentOptions,
  taxableBase,
} from "@/lib/calc";

const OFFICIAL_NOTE =
  "Es una estimación. El importe oficial es el de la boleta de ARBA y este sitio no es ARBA.";
const YEAR_NOTE =
  "Escala 2027: Ley 15.762 (Impositiva 2027), art. 33 inc. A. Mantiene los mismos tramos y alícuotas que 2026. Los descuentos que se muestran son los de 2026 (Res. 39/2026) y las 10 cuotas, las de 2026: al 1/1/2027 no se publicaron los descuentos ni el calendario 2027, así que quedan a verificar.";
const COEFFICIENT_LABEL = String(USED_BASE_COEFFICIENT).replace(".", ",");

type FieldErrors = {
  valuacion?: string;
  anio?: string;
};

type NoticeKind = "moto" | "municipal" | "out-of-range";

type ResultState =
  | {
      kind: "tax";
      year: number;
      fiscalValue: number;
      inputIsTaxBase: boolean;
      taxBase: number;
      tax: number;
      bracketName: string;
      detail: string;
    }
  | { kind: "notice"; notice: NoticeKind; year: number };

type CalculatorProps = {
  defaultYear?: string;
  heading?: string;
  submitLabel?: string;
  footnote?: string;
  contextLabel?: string;
};

export function Calculator({
  defaultYear = "2022",
  heading,
  submitLabel = "Calcular patente",
  footnote,
  contextLabel,
}: CalculatorProps = {}) {
  const reduceMotion = useReducedMotion();
  const [type, setType] = useState<VehicleType>("auto");
  const [year, setYear] = useState(defaultYear);
  const [valuacion, setValuacion] = useState("");
  const [inputIsTaxBase, setInputIsTaxBase] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [result, setResult] = useState<ResultState | null>(null);

  function taxResult(
    yearNumber: number,
    fiscalInput: number,
    alreadyBase: boolean,
  ): Extract<ResultState, { kind: "tax" }> {
    const taxBase = taxableBase(fiscalInput, alreadyBase);
    const calc = calculateTax(taxBase);
    return {
      kind: "tax",
      year: yearNumber,
      fiscalValue: fiscalInput,
      inputIsTaxBase: alreadyBase,
      taxBase,
      tax: calc.tax,
      bracketName: calc.bracket.name,
      detail: describeCalculation({
        year: yearNumber,
        fiscalValue: fiscalInput,
        taxBase,
        inputIsTaxBase: alreadyBase,
        result: calc,
      }),
    };
  }

  function onMoneyInput(
    value: string,
    setter: (next: string) => void,
  ) {
    const parsed = parseMoney(value);
    setter(Number.isFinite(parsed) ? formatNumber(parsed) : "");
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const nextErrors: FieldErrors = {};
    const yearNumber = Number(year);
    const fiscalInput = parseMoney(valuacion);

    // Las motos no tienen categoría en el art. 33: no hace falta validar el resto.
    if (type === "moto") {
      setErrors({});
      setResult({ kind: "notice", notice: "moto", year: yearNumber });
      return;
    }

    if (!Number.isFinite(yearNumber) || yearNumber < 1950 || yearNumber > TAX_YEAR) {
      nextErrors.anio = `Ingresá un año entre 1950 y ${TAX_YEAR}.`;
    }

    const jurisdiction = nextErrors.anio
      ? "arba"
      : classifyVehicle(type, yearNumber);

    if (
      jurisdiction === "arba" &&
      (!Number.isFinite(fiscalInput) || fiscalInput <= 0)
    ) {
      nextErrors.valuacion =
        "Ingresá la valuación fiscal de ARBA o el valor ACARA.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setResult(null);
      return;
    }

    if (jurisdiction === "municipal" || jurisdiction === "out-of-range") {
      setResult({ kind: "notice", notice: jurisdiction, year: yearNumber });
      return;
    }

    setResult(taxResult(yearNumber, fiscalInput, inputIsTaxBase));
  }

  function handleReset() {
    setType("auto");
    setYear(defaultYear);
    setValuacion("");
    setInputIsTaxBase(false);
    setErrors({});
    setResult(null);
  }

  return (
    <div className="calculator-panel rounded-[8px] bg-card p-5 md:p-7">
      {heading || contextLabel ? (
        <div className="mb-5">
          {heading ? <h2 className="heading">{heading}</h2> : null}
          {contextLabel ? (
            <p className="mt-2 text-sm text-muted">
              Estimación orientativa para {contextLabel}. Usá la valuación fiscal
              de ARBA o el valor ACARA, no el precio de lista ni el de mercado.
            </p>
          ) : null}
        </div>
      ) : null}
      <form onSubmit={handleSubmit} noValidate className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Tipo de vehículo" htmlFor="tipo">
            <select
              id="tipo"
              value={type}
              onChange={(event) => setType(event.target.value as VehicleType)}
              className="field-input"
            >
              <option value="auto">Automóvil</option>
              <option value="moto">Motocicleta</option>
            </select>
          </Field>
          <Field label="Año del vehículo" htmlFor="anio" error={errors.anio}>
            <input
              id="anio"
              type="number"
              min={1950}
              max={TAX_YEAR}
              value={year}
              onChange={(event) => setYear(event.target.value)}
              className="field-input"
            />
          </Field>
        </div>

        <Field
          label="Valuación fiscal o valor ACARA"
          htmlFor="valuacion"
          hint="La valuación fiscal de ARBA (constancia del trámite 294) o el valor ACARA de la versión y el modelo-año. No es el precio de lista ni el de mercado."
          error={errors.valuacion}
        >
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-muted">
              $
            </span>
            <input
              id="valuacion"
              inputMode="numeric"
              placeholder="16.000.000"
              value={valuacion}
              onChange={(event) => onMoneyInput(event.target.value, setValuacion)}
              className="field-input field-input-money"
            />
          </div>
        </Field>

        <label
          htmlFor="ya-es-base"
          className="flex items-start gap-2 text-sm leading-snug text-ink-soft"
        >
          <input
            id="ya-es-base"
            type="checkbox"
            checked={inputIsTaxBase}
            onChange={(event) => {
              const checked = event.target.checked;
              setInputIsTaxBase(checked);
              if (result?.kind === "tax") {
                setResult(taxResult(result.year, result.fiscalValue, checked));
              }
            }}
            className="mt-0.5 size-4 shrink-0"
          />
          <span>El monto cargado ya es la base imponible</span>
        </label>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-[8px] bg-accent px-5 text-sm font-semibold text-white hover:bg-accent-hover active:scale-[0.98]"
          >
            <CalculatorIcon size={18} />
            {submitLabel}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-11 items-center justify-center rounded-[8px] border border-line px-5 text-sm font-semibold text-foreground hover:bg-background active:scale-[0.98]"
          >
            Limpiar
          </button>
        </div>
      </form>

      <p className="mt-5 flex gap-2 text-sm leading-relaxed text-muted">
        <Info size={16} className="mt-0.5 shrink-0" />
        <span>
          {OFFICIAL_NOTE}
          {footnote ? ` ${footnote}` : null}
        </span>
      </p>
      <p className="mt-2 rounded-[8px] border border-line bg-accent-soft px-3 py-2 text-sm leading-relaxed text-ink-soft">
        {YEAR_NOTE}
      </p>

      <div className="mt-6" aria-live="polite">
        {result ? (
          result.kind === "notice" ? (
            <motion.div
              key="notice"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid gap-3 border-t border-line pt-6"
            >
              <NoticeContent notice={result.notice} />
            </motion.div>
          ) : (
            <TaxResult result={result} reduceMotion={reduceMotion} />
          )
        ) : (
          <p className="border-t border-line pt-6 text-sm text-muted">
            El resultado va a aparecer acá después de calcular.
          </p>
        )}
      </div>

      <details className="mt-6 text-sm">
        <summary className="cursor-pointer font-medium">
          Tabla de tramos {TAX_YEAR} (art. 33 inc. A, Ley 15.762)
        </summary>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border border-line text-left text-sm">
            <thead className="bg-accent text-white">
              <tr>
                <th className="px-3 py-2 font-medium">Base imponible</th>
                <th className="px-3 py-2 font-medium">Cálculo</th>
              </tr>
            </thead>
            <tbody>
              {TAX_BRACKETS.map((bracket) => (
                <tr key={bracket.name} className="border-t border-line">
                  <td className="px-3 py-2">{bracket.name}</td>
                  <td className="px-3 py-2">
                    {bracket.base === 0
                      ? `${bracket.rate * 100}% del valor`
                      : `${moneyFormatter.format(bracket.base)} + ${
                          bracket.rate * 100
                        }% del excedente`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}

function NoticeContent({ notice }: { notice: NoticeKind }) {
  if (notice === "moto") {
    return (
      <>
        <p className="font-semibold text-foreground">
          Las motos no están en la escala de ARBA
        </p>
        <p className="text-sm leading-relaxed text-ink-soft">
          La escala del impuesto a los Automotores {TAX_YEAR} (Ley 15.762,
          art. 33) no tiene una categoría para motocicletas, así que esta
          calculadora no estima el monto y no inventamos uno. En general la
          patente de una moto la fija y la cobra el municipio donde está
          radicada, según su ordenanza fiscal (Decreto-Ley 6769/58, art. 226
          inc. 10). Consultá en el municipio de radicación cuánto y cuándo se
          paga.
        </p>
      </>
    );
  }
  if (notice === "municipal") {
    return (
      <>
        <p className="font-semibold text-foreground">
          Este modelo-año lo cobra el municipio, no ARBA
        </p>
        <p className="text-sm leading-relaxed text-ink-soft">
          En {TAX_YEAR} el impuesto a los Automotores de los modelos-año{" "}
          {MUNICIPAL_MIN_MODEL_YEAR} a {MUNICIPAL_MAX_MODEL_YEAR} está transferido
          a los municipios (Ley 15.762, art. 34). El calendario, las cuotas y los
          descuentos de ARBA no se aplican a esos vehículos, por eso no calculamos
          un monto acá. Consultá en el municipio de radicación cuánto y cuándo
          pagar.
        </p>
      </>
    );
  }
  return (
    <>
      <p className="font-semibold text-foreground">
        Modelo-año fuera de la escala
      </p>
      <p className="text-sm leading-relaxed text-ink-soft">
        La escala de esta calculadora (Ley 15.762, art. 33) cubre los
        modelos-año 2017 a {TAX_YEAR}, y el art. 34 transfiere a los municipios
        los modelos {MUNICIPAL_MIN_MODEL_YEAR} a {MUNICIPAL_MAX_MODEL_YEAR}. Para
        modelos anteriores a {MUNICIPAL_MIN_MODEL_YEAR} no estimamos un monto:
        consultá en ARBA o en el municipio de radicación.
      </p>
    </>
  );
}

function TaxResult({
  result,
  reduceMotion,
}: {
  result: Extract<ResultState, { kind: "tax" }>;
  reduceMotion: boolean | null;
}) {
  const options = paymentOptions(result.tax);
  const annualPct = Math.round(ANNUAL_DISCOUNT_RATE * 100);
  const compliancePct = Math.round(COMPLIANCE_DISCOUNT_RATE * 100);
  return (
    <motion.div
      key="result"
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid gap-4 border-t border-line pt-6"
    >
      <p className="text-sm font-medium text-muted">
        Tramo: {result.bracketName}
        {" · "}
        {result.inputIsTaxBase
          ? `Base imponible = ${moneyFormatter.format(result.fiscalValue)} (el monto cargado ya es la base imponible)`
          : `Base imponible = ${moneyFormatter.format(result.fiscalValue)} × ${COEFFICIENT_LABEL} = ${moneyFormatter.format(result.taxBase)}`}
      </p>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
          Impuesto anual estimado (sin descuentos)
        </p>
        <p className="mt-1 font-mono text-4xl font-semibold tracking-tight text-accent md:text-5xl">
          {moneyFormatter.format(result.tax)}
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="border border-line bg-background p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            Por cuota ({INSTALLMENTS}, esquema 2026)
          </p>
          <p className="mt-1 font-mono text-2xl font-semibold">
            {moneyFormatter.format(options.installment)}
          </p>
        </div>
        <div className="border border-line bg-background p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            Cuota con {compliancePct}%* (2026)
          </p>
          <p className="mt-1 font-mono text-2xl font-semibold">
            {moneyFormatter.format(options.installmentWithBonus)}
          </p>
        </div>
        <div className="border border-line bg-background p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            Pago anual con {annualPct}%** (2026)
          </p>
          <p className="mt-1 font-mono text-2xl font-semibold">
            {moneyFormatter.format(options.annualWithDiscount)}
          </p>
        </div>
      </div>
      <details className="text-sm">
        <summary className="cursor-pointer font-medium">
          Ver detalle del cálculo
        </summary>
        <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-[8px] bg-background p-4 font-mono text-xs leading-relaxed text-ink-soft">
          {result.detail}
        </pre>
      </details>
      <div className="grid gap-1 text-xs leading-relaxed text-muted">
        <p>
          *Bonificación por buen cumplimiento ({compliancePct}% de cada cuota),
          vigente en 2026: aplicaba si pagabas la cuota en término, sin deudas
          exigibles y con las cuotas 2026 anteriores canceladas (Res. 39/2026,
          art. 2). Para 2027, a verificar.
        </p>
        <p>
          **Descuento por pago anual ({annualPct}%), vigente en 2026: solo si se
          cancelaba el total hasta el vencimiento de la primera cuota (Res.
          39/2026, art. 1). Los dos descuentos no se acumulaban (art. 3). Para
          2027, a verificar.
        </p>
        <p>
          Si es una camioneta, pick-up o furgón afectado a una actividad
          económica, ARBA puede aplicar otra alícuota (inc. B del art. 33):
          esta estimación usa la escala de autos. Si es 0 km, el primer año se
          toma la factura de venta (art. 228 del Código Fiscal).
        </p>
      </div>
    </motion.div>
  );
}

function Field({
  label,
  htmlFor,
  hint,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {hint ? <p className="text-xs leading-relaxed text-muted">{hint}</p> : null}
      {error ? (
        <p className="text-sm text-[#b42318]" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
