import Link from "next/link";
import { CheckCircle, MinusCircle, Warning } from "@phosphor-icons/react/dist/ssr";
import { formatRegistrations } from "@/lib/vehicles";
import {
  SITE_DISCLAIMER,
  VALUATION_CTA,
  formatIsoDate,
  formatMeasure,
  formatMoney,
  getEntryVersion,
  getListPriceSourceNotes,
  getV2Source,
  hasVerifiedTaxAmount,
  tractionLabel,
  verifiedAmount,
  vehiclesV2Dataset,
  type VehicleV2,
} from "@/lib/vehicles-v2";

function Section({
  title,
  children,
  id,
}: {
  title: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section className="mt-12 scroll-mt-32" id={id}>
      <h2 className="heading">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function TableWrap({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-[8px] border border-line bg-card">
      <table className="w-full min-w-[40rem] text-left text-sm">{children}</table>
    </div>
  );
}

function SpecTable({ rows }: { rows: { label: string; value: string }[] }) {
  if (rows.length === 0) return null;
  return (
    <table className="w-full text-left text-sm">
      <tbody>
        {rows.map((row) => (
          <tr key={row.label} className="border-b border-line last:border-0">
            <th scope="row" className="py-2.5 pr-4 font-normal text-muted">
              {row.label}
            </th>
            <td className="py-2.5 text-right font-medium text-ink">{row.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Disclaimer({ className = "" }: { className?: string }) {
  return (
    <p
      className={`rounded-[8px] border border-line bg-accent-soft px-4 py-3 text-sm leading-relaxed text-ink-soft ${className}`}
    >
      {SITE_DISCLAIMER}
    </p>
  );
}

export function SalesSection({ vehicle }: { vehicle: VehicleV2 }) {
  const periods = vehicle.sales_periods;
  if (periods.length === 0) return null;

  return (
    <Section title="Patentamientos" id="patentamientos">
      <TableWrap>
        <thead className="border-b border-line bg-accent-soft text-xs uppercase tracking-wide text-muted">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">Período</th>
            <th scope="col" className="px-4 py-3 font-semibold">Puesto</th>
            <th scope="col" className="px-4 py-3 font-semibold">Unidades</th>
            <th scope="col" className="px-4 py-3 font-semibold">Participación</th>
            <th scope="col" className="px-4 py-3 font-semibold">Fuente</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {periods.map((period) => {
            const source = getV2Source(vehicle, period.source_id);
            return (
              <tr key={period.period_label}>
                <th scope="row" className="px-4 py-3 align-top font-semibold text-ink">
                  {period.period_label}
                  <span className="mt-1 block text-xs font-normal text-muted">
                    {period.universe}
                  </span>
                </th>
                <td className="px-4 py-3 align-top text-ink">
                  {period.rank == null ? "Sin dato" : `#${period.rank}`}
                </td>
                <td className="px-4 py-3 align-top text-ink">
                  {period.units == null ? "Sin dato" : formatRegistrations(period.units)}
                </td>
                <td className="px-4 py-3 align-top text-ink">
                  {period.market_share_pct == null ? "Sin dato" : `${period.market_share_pct}%`}
                </td>
                <td className="px-4 py-3 align-top text-ink-soft">
                  {source ? (
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-line underline-offset-2 hover:text-accent"
                    >
                      {source.name}
                    </a>
                  ) : (
                    "Sin fuente"
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </TableWrap>
    </Section>
  );
}

export function PriceSection({ vehicle }: { vehicle: VehicleV2 }) {
  if (vehicle.versions.length === 0) return null;
  const notes = [
    ...new Set(
      vehicle.versions.flatMap((version) =>
        version.list_price.verification_note ? [version.list_price.verification_note] : [],
      ),
    ),
  ];

  const sourceNotes = getListPriceSourceNotes(vehicle);

  return (
    <Section title="Precio sugerido de lista por versión" id="precio">
      <TableWrap>
        <thead className="border-b border-line bg-accent-soft text-xs uppercase tracking-wide text-muted">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">Versión</th>
            <th scope="col" className="px-4 py-3 font-semibold">Motor</th>
            <th scope="col" className="px-4 py-3 font-semibold">Transmisión</th>
            <th scope="col" className="px-4 py-3 font-semibold">Tracción</th>
            <th scope="col" className="px-4 py-3 font-semibold">Precio de lista</th>
            <th scope="col" className="px-4 py-3 font-semibold">Fecha</th>
            <th scope="col" className="px-4 py-3 font-semibold">Fuente</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {vehicle.versions.map((version) => {
            const amount = verifiedAmount(version.list_price);
            const source = getV2Source(vehicle, version.list_price.source_id);
            return (
              <tr key={version.id}>
                <th scope="row" className="px-4 py-3 align-top font-semibold text-ink">
                  {version.name}
                  {version.notes ? (
                    <span className="mt-1 block text-xs font-normal text-muted">{version.notes}</span>
                  ) : null}
                </th>
                <td className="px-4 py-3 align-top text-ink-soft">{version.engine ?? "—"}</td>
                <td className="px-4 py-3 align-top text-ink-soft">
                  {version.transmission_label ?? "—"}
                </td>
                <td className="px-4 py-3 align-top text-ink-soft">
                  {tractionLabel(version.traction) ?? "—"}
                </td>
                <td className="px-4 py-3 align-top font-semibold text-ink">
                  {amount == null ? (
                    <a href="#calcular" className="font-semibold text-accent hover:text-accent-hover">
                      A verificar
                    </a>
                  ) : (
                    formatMoney(amount, version.list_price.currency)
                  )}
                </td>
                <td className="px-4 py-3 align-top text-ink-soft">
                  {amount == null ? "—" : formatIsoDate(version.list_price.as_of) ?? "—"}
                </td>
                <td className="px-4 py-3 align-top text-ink-soft">
                  {source ? (
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-line underline-offset-2 hover:text-accent"
                    >
                      {source.name}
                    </a>
                  ) : (
                    "—"
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </TableWrap>
      {sourceNotes.length > 0 ? (
        <ul className="mt-2 max-w-[68ch] list-none space-y-1 p-0">
          {sourceNotes.map((note) => (
            <li key={note.id} className="text-xs leading-relaxed text-muted">
              {note.label}{" "}
              {note.url ? (
                <a
                  href={note.url}
                  target="_blank"
                  rel="nofollow noopener"
                  className="underline decoration-line underline-offset-2 hover:text-accent"
                >
                  {note.name}
                </a>
              ) : (
                note.name
              )}
            </li>
          ))}
        </ul>
      ) : null}
      <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-ink-soft">
        {vehiclesV2Dataset.price_definition} El precio de lista no es la valuación fiscal ni
        el precio final de concesionario.
      </p>
      {notes.map((note) => (
        <p key={note} className="mt-2 max-w-[68ch] text-sm leading-relaxed text-muted">
          {note}
        </p>
      ))}
    </Section>
  );
}

export function ValuationSection({ vehicle }: { vehicle: VehicleV2 }) {
  const verified = hasVerifiedTaxAmount(vehicle);
  const tax = vehicle.estimated_annual_taxes[0];
  // El aviso del 1,5% sale del perfil fiscal v2, no de la carrocería.
  const showEconomic = vehicle.tax_profile.eligible_for_economic_use_1_5 === true;

  return (
    <Section title="Valuación fiscal y patente estimada" id="valuacion">
      <p className="max-w-[68ch] text-sm leading-relaxed text-ink-soft">
        PatenteArba no es ARBA. Sin una valuación fiscal verificada no publicamos un monto
        de patente. El precio de lista de arriba no se usa para calcularla.
      </p>
      {vehicle.tax_profile.legal_basis ? (
        <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-ink-soft">
          {vehicle.tax_profile.legal_basis}
        </p>
      ) : null}
      {vehicle.tax_profile.warning ? (
        <p className="mt-3 flex gap-2 rounded-[8px] border border-line bg-accent-soft px-4 py-3 text-sm leading-relaxed text-ink-soft">
          <Warning size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden />
          <span>{vehicle.tax_profile.warning}</span>
        </p>
      ) : null}
      {showEconomic ? (
        <div className="mt-4 rounded-[8px] border border-line bg-card p-5">
          <h3 className="text-sm font-semibold text-ink">
            Beneficio del 1,5% (art. 33 inc. B)
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            {vehicle.tax_profile.economic_use_rule_summary}
          </p>
        </div>
      ) : null}

      {verified ? (
        <div className="mt-4">
          <TableWrap>
            <thead className="border-b border-line bg-accent-soft text-xs uppercase tracking-wide text-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Año fiscal</th>
                <th scope="col" className="px-4 py-3 font-semibold">Valuación</th>
                <th scope="col" className="px-4 py-3 font-semibold">Patente anual</th>
                <th scope="col" className="px-4 py-3 font-semibold">Cuota</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {vehicle.fiscal_valuations.map((item) => {
                const amount = verifiedAmount(item.value);
                if (amount == null) return null;
                return (
                  <tr key={`${item.fiscal_year}-${item.version_id ?? "base"}`}>
                    <th scope="row" className="px-4 py-3 text-ink">{item.fiscal_year}</th>
                    <td className="px-4 py-3 font-semibold text-ink">
                      {formatMoney(amount, item.value.currency)}
                    </td>
                    <td className="px-4 py-3 text-muted">—</td>
                    <td className="px-4 py-3 text-muted">—</td>
                  </tr>
                );
              })}
              {vehicle.estimated_annual_taxes.map((item) => {
                const annual = verifiedAmount(item.annual_tax);
                const base = verifiedAmount(item.taxable_base);
                const installment = verifiedAmount(item.installment_amount);
                if (annual == null && base == null && installment == null) return null;
                return (
                  <tr key={`tax-${item.fiscal_year}-${item.version_id ?? "base"}`}>
                    <th scope="row" className="px-4 py-3 text-ink">{item.fiscal_year}</th>
                    <td className="px-4 py-3 text-ink">
                      {base == null ? "—" : formatMoney(base, item.taxable_base.currency)}
                    </td>
                    <td className="px-4 py-3 font-semibold text-ink">
                      {annual == null ? "—" : formatMoney(annual, item.annual_tax.currency)}
                    </td>
                    <td className="px-4 py-3 text-ink">
                      {installment == null
                        ? "—"
                        : formatMoney(installment, item.installment_amount.currency)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </TableWrap>
        </div>
      ) : (
        <div className="mt-4 rounded-[8px] border border-line bg-card p-5">
          <p className="max-w-[68ch] text-sm leading-relaxed text-ink-soft">
            {tax?.methodology ??
              "La patente se calcula sobre la valuación fiscal del período (Ley 15.558, art. 33). En usados, el art. 35 toma los valores de ACARA y aplica un coeficiente de 0,95. No calculamos ese impuesto con el precio de lista."}
          </p>
          {tax?.disclaimer ? (
            <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-muted">{tax.disclaimer}</p>
          ) : null}
          <a href="#calcular" className="cta mt-5">
            {VALUATION_CTA}
          </a>
          <p className="mt-4 text-sm">
            <Link href="/guia/valuacion-fiscal/" className="font-semibold text-accent hover:text-accent-hover">
              Cómo consultar la valuación fiscal
            </Link>
          </p>
        </div>
      )}
    </Section>
  );
}

export function TechSection({ vehicle }: { vehicle: VehicleV2 }) {
  const version = getEntryVersion(vehicle);
  const dimensions = vehicle.dimensions;
  const rows = [
    ["Motor", version?.engine],
    ["Potencia", formatMeasure(version?.power_cv, " CV")],
    ["Potencia combinada", formatMeasure(version?.combined_power_cv, " CV")],
    ["Potencia eléctrica", formatMeasure(version?.electric_power_cv, " CV")],
    ["Torque", formatMeasure(version?.torque_nm, " Nm")],
    ["Torque combinado", formatMeasure(version?.combined_torque_nm, " Nm")],
    ["Batería", formatMeasure(version?.battery_kwh, " kWh")],
    ["Combustible", version?.fuel_label],
    ["Transmisión", version?.transmission_label],
    ["Tracción", tractionLabel(version?.traction ?? null)],
    ["Largo", formatMeasure(dimensions.length_mm, " mm")],
    ["Ancho sin espejos", formatMeasure(dimensions.width_mm_without_mirrors, " mm")],
    ["Ancho con espejos", formatMeasure(dimensions.width_mm_with_mirrors, " mm")],
    ["Alto", formatMeasure(dimensions.height_mm, " mm")],
    ["Distancia entre ejes", formatMeasure(dimensions.wheelbase_mm, " mm")],
    ["Baúl", formatMeasure(dimensions.trunk_l, " L")],
    ["Tanque", formatMeasure(dimensions.fuel_tank_l, " L")],
    ["Peso en orden de marcha", formatMeasure(dimensions.curb_weight_kg, " kg")],
    ["Peso bruto total", formatMeasure(dimensions.gross_weight_kg, " kg")],
    ["Carga", formatMeasure(dimensions.payload_kg, " kg")],
    ["Pasajeros", formatMeasure(dimensions.passengers)],
  ].flatMap(([label, value]) => (value ? [{ label: String(label), value }] : []));

  if (rows.length === 0 && !dimensions.verification_note) return null;

  return (
    <Section title="Ficha técnica y dimensiones" id="ficha-tecnica">
      {rows.length > 0 ? (
        <div className="rounded-[8px] border border-line bg-card px-5">
          <SpecTable rows={rows} />
        </div>
      ) : null}
      {version ? (
        <p className="mt-3 text-xs text-muted">
          Motor y potencia de la versión de entrada ({version.name}).
        </p>
      ) : null}
      {dimensions.verification_note ? (
        <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-muted">
          {dimensions.verification_note}
        </p>
      ) : null}
    </Section>
  );
}

export function EquipmentSection({ vehicle }: { vehicle: VehicleV2 }) {
  const items = vehicle.featured_equipment.items;
  if (items.length === 0) return null;
  return (
    <Section title="Equipamiento destacado" id="equipamiento">
      <ul className="grid gap-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
            <CheckCircle size={18} weight="fill" className="mt-0.5 shrink-0 text-accent" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function ConsumptionSection({ vehicle }: { vehicle: VehicleV2 }) {
  const consumption = vehicle.consumption;
  const rows = [
    ["Ciclo", consumption.standard],
    ["Urbano", formatMeasure(consumption.urban_l_100km, " L/100 km")],
    ["Extraurbano", formatMeasure(consumption.extra_urban_l_100km, " L/100 km")],
    ["Combinado", formatMeasure(consumption.combined_l_100km, " L/100 km")],
    ["Autonomía eléctrica", formatMeasure(consumption.electric_range_km, " km")],
  ].flatMap(([label, value]) => (value ? [{ label: String(label), value }] : []));

  if (rows.length === 0 && consumption.verification_status !== "a_verificar") return null;

  return (
    <Section title="Consumo" id="consumo">
      {rows.length > 0 ? (
        <div className="rounded-[8px] border border-line bg-card px-5">
          <SpecTable rows={rows} />
        </div>
      ) : (
        <p className="max-w-[68ch] text-sm leading-relaxed text-ink-soft">
          Pendiente de ficha oficial. No publicamos cifras de consumo sin esa fuente.
        </p>
      )}
    </Section>
  );
}

export function ProsConsSection({ vehicle }: { vehicle: VehicleV2 }) {
  const pros = vehicle.pros;
  const cons = vehicle.cons;
  if (pros.length === 0 && cons.length === 0) return null;
  return (
    <Section title="Puntos a favor y a tener en cuenta" id="pros-contras">
      <div className="grid gap-4 md:grid-cols-2">
        {pros.length > 0 ? (
          <div className="rounded-[8px] border border-line bg-card p-5">
            <h3 className="text-sm font-semibold text-ink">A favor</h3>
            <ul className="mt-3 grid gap-2.5">
              {pros.map((item) => (
                <li key={item.text} className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
                  <CheckCircle size={18} weight="fill" className="mt-0.5 shrink-0 text-accent" aria-hidden />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {cons.length > 0 ? (
          <div className="rounded-[8px] border border-line bg-card p-5">
            <h3 className="text-sm font-semibold text-ink">A tener en cuenta</h3>
            <ul className="mt-3 grid gap-2.5">
              {cons.map((item) => (
                <li key={item.text} className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
                  <MinusCircle size={18} weight="fill" className="mt-0.5 shrink-0 text-muted" aria-hidden />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </Section>
  );
}

export function FaqSection({ vehicle }: { vehicle: VehicleV2 }) {
  const faqs = vehicle.faq;
  if (faqs.length === 0) return null;
  return (
    <Section title="Preguntas frecuentes" id="preguntas">
      <div className="divide-y divide-line rounded-[8px] border border-line bg-card">
        {faqs.map((faq) => (
          <details key={faq.question} className="group px-5 py-4">
            <summary className="cursor-pointer list-none text-sm font-semibold text-ink marker:hidden [&::-webkit-details-marker]:hidden">
              <span className="flex items-start justify-between gap-4">
                {faq.question}
                <span className="shrink-0 text-accent transition-transform group-open:rotate-45" aria-hidden>
                  +
                </span>
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{faq.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

export function SourcesSection({ vehicle }: { vehicle: VehicleV2 }) {
  const sources = vehicle.sources;
  if (sources.length === 0) return null;
  return (
    <Section title="Fuentes" id="fuentes">
      <ul className="grid gap-3">
        {sources.map((source) => (
          <li key={source.id} className="text-sm leading-relaxed text-ink-soft">
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-accent underline decoration-line underline-offset-2 hover:text-accent-hover"
            >
              {source.name}
            </a>
            <span className="text-muted">
              {" "}
              · consulta {formatIsoDate(source.accessed_at)}
              {source.published_at ? ` · publicado ${formatIsoDate(source.published_at)}` : ""}
            </span>
            <span className="mt-1 block text-muted">{source.used_for}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function UpdatedLine({ vehicle }: { vehicle: VehicleV2 }) {
  if (!vehicle.updated) return null;
  return (
    <p className="mt-10 text-sm text-muted">
      Ficha actualizada el {formatIsoDate(vehicle.updated)}
      {vehicle.updated_by ? ` · ${vehicle.updated_by}` : ""}.
    </p>
  );
}
