import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CaretRight, Warning } from "@phosphor-icons/react/dist/ssr";
import { Calculator } from "@/components/Calculator";
import { ExtendedSections, FaqSection } from "@/components/modelos/ExtendedSections";
import { ImageCredit } from "@/components/modelos/ImageCredit";
import { VehicleCard } from "@/components/modelos/VehicleCard";
import { VehicleImage } from "@/components/modelos/VehicleImage";
import {
  JsonLd,
  breadcrumbJsonLd,
  buildPageMetadata,
  faqPageJsonLd,
} from "@/lib/seo";
import { SITE_NAME, YEAR } from "@/lib/site";
import { vehicleJsonLd } from "@/lib/vehicle-schema";
import {
  formatPriceRange,
  formatRank,
  formatRegistrations,
  getAllVehicles,
  getRelatedVehicles,
  getVehicle,
  getVehicleExtended,
  getVehicleImage,
  isPickup,
  vehicleDisplayName,
  vehiclesDataset,
} from "@/lib/vehicles";

export function generateStaticParams() {
  return getAllVehicles().map((vehicle) => ({ slug: vehicle.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then(({ slug }) => {
    const vehicle = getVehicle(slug);
    if (!vehicle) return {};
    const image = getVehicleImage(vehicle);
    return buildPageMetadata({
      image: image
        ? { src: image.src, width: image.width, height: image.height, alt: image.alt }
        : undefined,
      title: vehicle.seo_title,
      description: vehicle.meta_description,
      path: `/modelos/${vehicle.slug}/`,
      absoluteTitle: true,
      type: "article",
      keywords: [
        vehicleDisplayName(vehicle),
        "patente ARBA",
        `patente ${vehicle.model}`,
        SITE_NAME,
      ],
    });
  });
}

type SpecKey =
  | "engine"
  | "displacement_cc"
  | "power_cv"
  | "torque_nm"
  | "fuel"
  | "transmission"
  | "traction"
  | "length_mm"
  | "trunk_l"
  | "cargo_capacity_kg"
  | "airbags";

const SPEC_ROWS: { key: SpecKey; label: string; suffix?: string }[] = [
  { key: "engine", label: "Motor" },
  { key: "displacement_cc", label: "Cilindrada", suffix: " cc" },
  { key: "power_cv", label: "Potencia", suffix: " CV" },
  { key: "torque_nm", label: "Torque", suffix: " Nm" },
  { key: "fuel", label: "Combustible" },
  { key: "transmission", label: "Transmisión" },
  { key: "traction", label: "Tracción" },
  { key: "length_mm", label: "Largo", suffix: " mm" },
  { key: "trunk_l", label: "Baúl", suffix: " L" },
  { key: "cargo_capacity_kg", label: "Carga", suffix: " kg" },
  { key: "airbags", label: "Airbags" },
];

function formatSpecValue(
  value: string | number | null,
  suffix?: string,
): string | null {
  if (value == null || value === "") return null;
  return `${value}${suffix ?? ""}`;
}

export default async function ModeloPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vehicle = getVehicle(slug);
  if (!vehicle) notFound();

  const name = vehicleDisplayName(vehicle);
  const related = getRelatedVehicles(vehicle.slug, 3);
  const pickup = isPickup(vehicle);
  const image = getVehicleImage(vehicle);
  const extended = getVehicleExtended(vehicle);
  const realFaqs =
    extended && !extended.isSample ? (extended.data.faqs ?? []) : [];

  const stats = [
    {
      label: "Ranking 2026 YTD",
      value: formatRank(vehicle.sales.rank_2026_ytd),
      hint: "Acumulado ene-ago",
    },
    {
      label: "Patentamientos ene-ago 2026",
      value: formatRegistrations(vehicle.sales.registrations_2026_through_august),
      hint: "Unidades",
    },
    {
      label: "Ranking 2025",
      value: formatRank(vehicle.sales.rank_2025),
      hint: "Año completo",
    },
    {
      label: "Patentamientos 2025",
      value: formatRegistrations(vehicle.sales.registrations_2025),
      hint: "Unidades",
    },
  ];

  return (
    <article className="mx-auto max-w-5xl px-4 py-10 md:py-14">
      <JsonLd data={vehicleJsonLd(vehicle, image)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "Modelos", path: "/modelos/" },
          { name: name, path: `/modelos/${vehicle.slug}/` },
        ])}
      />
      {realFaqs.length > 0 ? (
        <JsonLd data={faqPageJsonLd(realFaqs)} />
      ) : null}

      {/* 1. Hero: título + datos de contexto a la izquierda, foto a la derecha */}
      <header className="grid gap-x-10 gap-y-6 lg:grid-cols-2">
        <div className="lg:col-start-1">
          <nav aria-label="Ruta de navegación" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-accent">Inicio</Link>
              </li>
              <li aria-hidden><CaretRight size={12} /></li>
              <li>
                <Link href="/modelos/" className="text-accent hover:text-accent-hover">
                  Modelos
                </Link>
              </li>
              <li aria-hidden><CaretRight size={12} /></li>
              <li aria-current="page" className="text-ink-soft">{name}</li>
            </ol>
          </nav>
          <h1 className="title title-page mt-4">
            <span className="block">{vehicle.brand}</span>
            <span className="title-accent">{vehicle.model}.</span>
          </h1>
          <ul className="mt-5 flex flex-wrap gap-2 text-[13px] font-semibold">
            <li className="rounded-[8px] bg-accent px-3 py-1.5 text-white">
              {formatRank(vehicle.sales.rank_2026_ytd)} en patentamientos 2026
            </li>
            <li className="rounded-[8px] border border-line bg-card px-3 py-1.5 text-ink-soft">
              {vehicle.body_type}
            </li>
            <li className="rounded-[8px] border border-line bg-card px-3 py-1.5 text-ink-soft">
              Origen {vehicle.origin}
            </li>
          </ul>
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <VehicleImage
            image={image}
            name={name}
            priority
            sizes="(min-width: 1024px) 480px, calc(100vw - 2rem)"
          />
          {image ? (
            <ImageCredit image={image} withDisclaimer className="mt-2" />
          ) : null}
        </div>

        <div className="lg:col-start-1">
          <p className="text-lg leading-relaxed text-muted">
            {vehicle.short_description}
          </p>
          <a href="#calcular" className="cta mt-6">
            {vehicle.cta}
            <ArrowRight size={16} aria-hidden />
          </a>
        </div>
      </header>

      {/* 2. Datos clave de ventas */}
      <dl className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-[8px] border border-line bg-card p-4"
          >
            <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
              {stat.label}
            </dt>
            <dd className="mt-2 text-2xl font-bold tracking-tight text-ink">
              {stat.value}
            </dd>
            <p className="mt-1 text-xs text-muted">{stat.hint}</p>
          </div>
        ))}
      </dl>

      {/* 3. Precio de lista + ficha técnica */}
      <div className="mt-10 grid gap-6 lg:grid-cols-5">
        <section className="rounded-[8px] border border-line bg-card p-5 lg:col-span-2">
          <h2 className="heading">Precio sugerido de lista</h2>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-ink">
            {formatPriceRange(vehicle)}
          </p>
          <p className="mt-2 text-sm text-muted">
            Versión de entrada: {vehicle.price_reference.entry_version}. Fecha de
            referencia: {vehicle.price_reference.price_date}.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            {vehiclesDataset.price_definition} Para estimar la patente necesitás la
            valuación fiscal, no este rango.
          </p>
        </section>

        <section className="rounded-[8px] border border-line bg-card p-5 lg:col-span-3">
          <h2 className="heading">Ficha técnica</h2>
          <dl className="mt-3 grid gap-x-8 sm:grid-cols-2">
            {SPEC_ROWS.map((row) => {
              const formatted = formatSpecValue(
                vehicle.technical_specs[row.key],
                row.suffix,
              );
              if (!formatted) return null;
              return (
                <div
                  key={row.key}
                  className="flex items-baseline justify-between gap-4 border-b border-line py-2.5 text-sm"
                >
                  <dt className="text-muted">{row.label}</dt>
                  <dd className="text-right font-medium text-ink">{formatted}</dd>
                </div>
              );
            })}
          </dl>
        </section>
      </div>

      {/* 4. Datos ampliados (solo se muestran las secciones con datos) */}
      {extended ? (
        <ExtendedSections data={extended.data} isSample={extended.isSample} />
      ) : null}

      {/* 5. Aviso de pick-ups */}
      {pickup ? (
        <p className="mt-12 flex gap-2 rounded-[8px] border border-line bg-accent-soft px-4 py-3 text-sm leading-relaxed text-ink-soft">
          <Warning size={18} className="mt-0.5 shrink-0 text-accent" />
          {vehiclesDataset.arba_2026.warning}
        </p>
      ) : null}

      {/* 6. Calculadora (sin cambios de lógica) */}
      <section className="mt-12 scroll-mt-32" id="calcular">
        <div className="mx-auto max-w-[68ch]">
          <Calculator
            defaultYear={String(YEAR)}
            heading={`Estimar patente ${YEAR}`}
            submitLabel={vehicle.cta}
            contextLabel={name}
            footnote="El precio de lista de esta ficha no se carga como valuación. Usá el valor fiscal de la boleta o de ARBA."
          />
          <p className="mt-4 text-sm">
            <Link
              href="/guia/valuacion-fiscal/"
              className="font-semibold text-accent hover:text-accent-hover"
            >
              Cómo consultar la valuación fiscal
            </Link>
          </p>
        </div>
      </section>

      {/* 7. Preguntas frecuentes */}
      {extended ? <FaqSection data={extended.data} /> : null}

      {/* 8. Otros modelos */}
      <section className="mt-16">
        <h2 className="heading">Otros modelos</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <li key={item.slug}>
              <VehicleCard vehicle={item} variant="compact" />
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm">
          <Link href="/modelos/" className="font-semibold text-accent hover:text-accent-hover">
            Ver todos los modelos
          </Link>
        </p>
        <p className="mt-2 text-xs text-muted">
          Fotos con licencia libre.{" "}
          <Link href="/modelos/#creditos" className="underline underline-offset-2 hover:text-accent">
            Ver créditos
          </Link>
          .
        </p>
      </section>
    </article>
  );
}
