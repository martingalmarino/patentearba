import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CaretRight } from "@phosphor-icons/react/dist/ssr";
import { Calculator } from "@/components/Calculator";
import {
  ConsumptionSection,
  Disclaimer,
  EquipmentSection,
  FaqSection,
  PriceSection,
  ProsConsSection,
  SalesSection,
  SourcesSection,
  TechSection,
  UpdatedLine,
  ValuationSection,
} from "@/components/modelos/ExtendedSections";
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
import { carJsonLd, productJsonLd } from "@/lib/vehicle-schema";
import { RESERVED_IMAGE } from "@/lib/vehicles-v2";
import {
  currentSalesPeriod,
  getSortedVehiclesV2,
  getVehicleV2,
  publishableImage,
  vehicleV2Name,
} from "@/lib/vehicles-v2";

export function generateStaticParams() {
  return getSortedVehiclesV2().map((vehicle) => ({ slug: vehicle.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then(({ slug }) => {
    const vehicle = getVehicleV2(slug);
    if (!vehicle) return {};
    const image = publishableImage(vehicle);
    return buildPageMetadata({
      image: image?.url
        ? {
            src: image.url,
            width: RESERVED_IMAGE.width,
            height: RESERVED_IMAGE.height,
            alt: image.alt,
          }
        : undefined,
      title: vehicle.seo_title,
      description: vehicle.meta_description,
      path: `/modelos/${vehicle.slug}/`,
      absoluteTitle: true,
      type: "article",
      modifiedTime: vehicle.updated,
      keywords: [
        vehicleV2Name(vehicle),
        "patente ARBA",
        `patente ${vehicle.model}`,
        SITE_NAME,
      ],
    });
  });
}

export default async function ModeloPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vehicle = getVehicleV2(slug);
  if (!vehicle) notFound();

  const name = vehicleV2Name(vehicle);
  const image = publishableImage(vehicle);
  const latest = currentSalesPeriod(vehicle);
  const visibleFaqs = vehicle.faq;

  const related = vehicle.related_models.flatMap((item) => {
    const match = getVehicleV2(item.slug);
    return match ? [{ vehicle: match, reason: item.reason }] : [];
  });

  return (
    <article className="mx-auto max-w-5xl px-4 py-10 md:py-14">
      <JsonLd data={carJsonLd(vehicle, image)} />
      <JsonLd data={productJsonLd(vehicle, image)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "Modelos", path: "/modelos/" },
          { name, path: `/modelos/${vehicle.slug}/` },
        ])}
      />
      {visibleFaqs.length > 0 ? (
        <JsonLd
          data={faqPageJsonLd(
            visibleFaqs.map((item) => ({ question: item.question, answer: item.answer })),
          )}
        />
      ) : null}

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
            {latest && latest.rank != null ? (
              <li className="rounded-[8px] bg-accent px-3 py-1.5 text-white">
                #{latest.rank} en {latest.period_label}
              </li>
            ) : null}
            <li className="rounded-[8px] border border-line bg-card px-3 py-1.5 text-ink-soft">
              {vehicle.body_type}
            </li>
            <li className="rounded-[8px] border border-line bg-card px-3 py-1.5 text-ink-soft">
              Origen {vehicle.origin}
            </li>
          </ul>
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <VehicleImage image={image} name={name} priority />
          {image ? <ImageCredit image={image} withDisclaimer className="mt-2" /> : null}
        </div>

        <div className="lg:col-start-1">
          <p className="text-lg leading-relaxed text-muted">{vehicle.short_description}</p>
          <Disclaimer className="mt-5" />
          <a href="#calcular" className="cta mt-6">
            {vehicle.cta}
            <ArrowRight size={16} aria-hidden />
          </a>
        </div>
      </header>

      <SalesSection vehicle={vehicle} />
      <PriceSection vehicle={vehicle} />
      <ValuationSection vehicle={vehicle} />

      <section className="mt-12 scroll-mt-32" id="calcular">
        <div className="mx-auto max-w-[68ch]">
          <Calculator
            defaultYear={String(YEAR)}
            heading={`Estimar patente ${YEAR}`}
            submitLabel={vehicle.cta}
            contextLabel={name}
            footnote="El precio de lista de esta ficha no se carga como valuación. Usá el valor fiscal de la boleta o de ARBA. PatenteArba no es ARBA: la liquidación vigente es la de la Agencia."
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

      <TechSection vehicle={vehicle} />
      <EquipmentSection vehicle={vehicle} />
      <ConsumptionSection vehicle={vehicle} />
      <ProsConsSection vehicle={vehicle} />
      <FaqSection vehicle={vehicle} />
      <SourcesSection vehicle={vehicle} />

      {related.length > 0 ? (
        <section className="mt-16">
          <h2 className="heading">Modelos relacionados</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.vehicle.slug}>
                <VehicleCard vehicle={item.vehicle} variant="compact" />
                <p className="mt-2 text-xs leading-relaxed text-muted">{item.reason}</p>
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
      ) : null}

      <UpdatedLine vehicle={vehicle} />
    </article>
  );
}
