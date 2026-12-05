import Link from "next/link";
import { CheckCircle, MinusCircle, Warning } from "@phosphor-icons/react/dist/ssr";
import {
  SITE_DISCLAIMER,
  VALUATION_CTA,
  entryVersion,
  formatArs,
  formatIsoDate,
  formatMeasure,
  hasVerifiedTaxAmount,
  sourceById,
  tractionLabel,
  verifiedAmount,
  type VehicleV2,
} from "@/lib/vehicle-extended";
import {
  type Vehicle,
  formatPriceRange,
  formatRank,
  formatRegistrations,
  vehiclesDataset,
} from "@/lib/vehicles";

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

export function ExampleBanner() {
  return (
    <p className="mt-6 rounded-[8px] border border-dashed border-accent bg-card px-4 py-3 text-sm leading-relaxed text-ink-soft">
      <strong className="text-accent">Vista previa del esquema v2.</strong> Los datos de
      esta ficha están verificados al 4 de diciembre de 2026. El esquema pide
      recontraverificar los precios en ford.com.ar antes de publicarlos: en producción
      esta ficha sigue con el dataset anterior.
    </p>
  );
}

export function SalesSection({
  vehicle,
  profile,
}: {
  vehicle: Vehicle;
  profile?: VehicleV2;
}) {
  const periods = profile?.sales_periods ?? [];
  if (periods.length > 0) {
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
              const source = sourceById(profile?.sources ?? [], period.source_id);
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

  const stats = [
    {
      label: "Puesto ene–ago 2026",
      value: formatRank(vehicle.sales.rank_2026_ytd),
      hint: "Dataset vigente",
    },
    {
      label: "Unidades ene–ago 2026",
      value: formatRegistrations(vehicle.sales.registrations_2026_through_august),
      hint: "Patentamientos",
    },
    {
      label: "Puesto 2025",
      value: formatRank(vehicle.sales.rank_2025),
      hint: "Año completo",
    },
    {
      label: "Unidades 2025",
      value: formatRegistrations(vehicle.sales.registrations_2025),
      hint: "Patentamientos",
    },
  ];

  return (
    <Section title="Patentamientos" id="patentamientos">
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-[8px] border border-line bg-card p-4">
            <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
              {stat.label}
            </dt>
            <dd className="mt-2 text-2xl font-bold tracking-tight text-ink">{stat.value}</dd>
            <p className="mt-1 text-xs text-muted">{stat.hint}</p>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function PriceSection({
  vehicle,
  profile,
}: {
  vehicle: Vehicle;
  profile?: VehicleV2;
}) {
  if (profile && profile.versions.length > 0) {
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
            {profile.versions.map((version) => {
              const amount = verifiedAmount(version.list_price);
              const source = sourceById(profile.sources, version.list_price.source_id);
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
                      formatArs(amount)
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
        <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-ink-soft">
          {vehiclesDataset.price_definition} El precio de lista no es la valuación fiscal ni
          el precio final de concesionario.
        </p>
      </Section>
    );
  }

  return (
    <Section title="Precio sugerido de lista" id="precio">
      <div className="rounded-[8px] border border-line bg-card p-5">
        <p className="text-2xl font-semibold tracking-tight text-ink">{formatPriceRange(vehicle)}</p>
        <p className="mt-2 text-sm text-muted">
          Versión de entrada: {vehicle.price_reference.entry_version}. Fecha de referencia:{" "}
          {vehicle.price_reference.price_date}.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          {vehiclesDataset.price_definition} Para estimar la patente necesitás la valuación
          fiscal, no este rango.
        </p>
      </div>
    </Section>
  );
}

export function ValuationSection({
  vehicle,
  profile,
}: {
  vehicle: Vehicle;
  profile?: VehicleV2;
}) {
  const verified = profile ? hasVerifiedTaxAmount(profile) : false;
  const tax = profile?.estimated_annual_taxes[0];
  const showEconomic = profile?.tax_profile.eligible_for_economic_use_1_5 === true;
  const pickupFallback = !profile && vehicle.body_type.toLowerCase().includes("pick-up");

  return (
    <Section title="Valuación fiscal y patente estimada" id="valuacion">
      <p className="max-w-[68ch] text-sm leading-relaxed text-ink-soft">
        PatenteArba no es ARBA. Sin una valuación fiscal verificada no publicamos un monto
        de patente. El precio de lista de arriba no se usa para calcularla.
      </p>
      {profile?.tax_profile.legal_basis ? (
        <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-ink-soft">
          {profile.tax_profile.legal_basis}
        </p>
      ) : null}
      {profile?.tax_profile.warning ? (
        <p className="mt-3 flex gap-2 rounded-[8px] border border-line bg-accent-soft px-4 py-3 text-sm leading-relaxed text-ink-soft">
          <Warning size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden />
          <span>{profile.tax_profile.warning}</span>
        </p>
      ) : null}
      {showEconomic ? (
        <div className="mt-4 rounded-[8px] border border-line bg-card p-5">
          <h3 className="text-sm font-semibold text-ink">
            Beneficio del 1,5% (art. 33 inc. B)
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            {profile?.tax_profile.economic_use_rule_summary}
          </p>
        </div>
      ) : null}
      {pickupFallback ? (
        <p className="mt-4 flex gap-2 rounded-[8px] border border-line bg-accent-soft px-4 py-3 text-sm leading-relaxed text-ink-soft">
          <Warning size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden />
          <span>{vehiclesDataset.arba_2026.warning}</span>
        </p>
      ) : null}

      {verified && profile ? (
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
              {profile.fiscal_valuations.map((item) => {
                const amount = verifiedAmount(item.value);
                if (amount == null) return null;
                return (
                  <tr key={`${item.fiscal_year}-${item.version_id ?? "base"}`}>
                    <th scope="row" className="px-4 py-3 text-ink">{item.fiscal_year}</th>
                    <td className="px-4 py-3 font-semibold text-ink">{formatArs(amount)}</td>
                    <td className="px-4 py-3 text-muted">—</td>
                    <td className="px-4 py-3 text-muted">—</td>
                  </tr>
                );
              })}
              {profile.estimated_annual_taxes.map((item) => {
                const annual = verifiedAmount(item.annual_tax);
                const base = verifiedAmount(item.taxable_base);
                const installment = verifiedAmount(item.installment_amount);
                if (annual == null && base == null && installment == null) return null;
                return (
                  <tr key={`tax-${item.fiscal_year}-${item.version_id ?? "base"}`}>
                    <th scope="row" className="px-4 py-3 text-ink">{item.fiscal_year}</th>
                    <td className="px-4 py-3 text-ink">{base == null ? "—" : formatArs(base)}</td>
                    <td className="px-4 py-3 font-semibold text-ink">
                      {annual == null ? "—" : formatArs(annual)}
                    </td>
                    <td className="px-4 py-3 text-ink">
                      {installment == null ? "—" : formatArs(installment)}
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

export function TechSection({
  vehicle,
  profile,
}: {
  vehicle: Vehicle;
  profile?: VehicleV2;
}) {
  if (!profile) {
    const rows = [
      ["Motor", vehicle.technical_specs.engine],
      ["Cilindrada", vehicle.technical_specs.displacement_cc == null ? null : `${vehicle.technical_specs.displacement_cc} cc`],
      ["Potencia", vehicle.technical_specs.power_cv == null || vehicle.technical_specs.power_cv === "" ? null : `${vehicle.technical_specs.power_cv} CV`],
      ["Torque", vehicle.technical_specs.torque_nm == null || vehicle.technical_specs.torque_nm === "" ? null : `${vehicle.technical_specs.torque_nm} Nm`],
      ["Combustible", vehicle.technical_specs.fuel],
      ["Transmisión", vehicle.technical_specs.transmission],
      ["Tracción", vehicle.technical_specs.traction],
      ["Largo", vehicle.technical_specs.length_mm == null || vehicle.technical_specs.length_mm === "" ? null : `${vehicle.technical_specs.length_mm} mm`],
      ["Baúl", vehicle.technical_specs.trunk_l == null ? null : `${vehicle.technical_specs.trunk_l} L`],
      ["Carga", vehicle.technical_specs.cargo_capacity_kg == null ? null : `${vehicle.technical_specs.cargo_capacity_kg} kg`],
      ["Airbags", vehicle.technical_specs.airbags == null || vehicle.technical_specs.airbags === "" ? null : String(vehicle.technical_specs.airbags)],
    ].flatMap(([label, value]) =>
      value == null || value === "" ? [] : [{ label: String(label), value: String(value) }],
    );
    return (
      <Section title="Ficha técnica" id="ficha-tecnica">
        <div className="rounded-[8px] border border-line bg-card px-5">
          <SpecTable rows={rows} />
        </div>
      </Section>
    );
  }

  const version = entryVersion(profile);
  const dimensions = profile.dimensions;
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

  return (
    <Section title="Ficha técnica y dimensiones" id="ficha-tecnica">
      <div className="rounded-[8px] border border-line bg-card px-5">
        <SpecTable rows={rows} />
      </div>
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

export function EquipmentSection({ profile }: { profile?: VehicleV2 }) {
  const items = profile?.featured_equipment.items ?? [];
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

export function ConsumptionSection({ profile }: { profile?: VehicleV2 }) {
  if (!profile) return null;
  const consumption = profile.consumption;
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

export function ProsConsSection({ profile }: { profile?: VehicleV2 }) {
  const pros = profile?.pros ?? [];
  const cons = profile?.cons ?? [];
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

export function FaqSection({ profile }: { profile?: VehicleV2 }) {
  const faqs = profile?.faq ?? [];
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

export function SourcesSection({ profile }: { profile?: VehicleV2 }) {
  const sources = profile?.sources ?? [];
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

export function UpdatedLine({ profile }: { profile?: VehicleV2 }) {
  if (!profile?.updated) return null;
  return (
    <p className="mt-10 text-sm text-muted">
      Ficha actualizada el {formatIsoDate(profile.updated)}
      {profile.updated_by ? ` · ${profile.updated_by}` : ""}.
    </p>
  );
}
