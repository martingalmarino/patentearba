import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CaretRight } from "@phosphor-icons/react/dist/ssr";
import { Calculator } from "@/components/Calculator";
import {
  ConsumptionSection,
  Disclaimer,
  EquipmentSection,
  ExampleBanner,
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
import { latestSalesPeriod } from "@/lib/vehicle-extended";
import {
  formatRank,
  getAllVehicles,
  getRelatedVehicles,
  getVehicle,
  getVehicleImage,
  getVehicleProfile,
  vehicleDisplayName,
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
    const profile = getVehicleProfile(vehicle)?.data;
    const image = getVehicleImage(vehicle);
    return buildPageMetadata({
      image: image
        ? { src: image.src, width: image.width, height: image.height, alt: image.alt }
        : undefined,
      title: profile?.seo_title ?? vehicle.seo_title,
      description: profile?.meta_description ?? vehicle.meta_description,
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

export default async function ModeloPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vehicle = getVehicle(slug);
  if (!vehicle) notFound();

  const loaded = getVehicleProfile(vehicle);
  const profile = loaded?.data;
  const name = `${profile?.brand ?? vehicle.brand} ${profile?.model ?? vehicle.model}`;
  const image = getVehicleImage(vehicle);
  const bodyType = profile?.body_type ?? vehicle.body_type;
  const origin = profile?.origin ?? vehicle.origin;
  const description = profile?.short_description ?? vehicle.short_description;
  const cta = profile?.cta ?? vehicle.cta;
  const latest = profile ? latestSalesPeriod(profile) : undefined;
  const visibleFaqs = profile?.faq ?? [];

  const related = profile?.related_models?.length
    ? profile.related_models.flatMap((item) => {
        const match = getVehicle(item.slug);
        return match ? [{ vehicle: match, reason: item.reason }] : [];
      })
    : getRelatedVehicles(vehicle.slug, 3).map((item) => ({ vehicle: item, reason: null }));

  return (
    <article className="mx-auto max-w-5xl px-4 py-10 md:py-14">
      <JsonLd data={carJsonLd(vehicle, image, profile)} />
      <JsonLd data={productJsonLd(vehicle, image, profile)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "Modelos", path: "/modelos/" },
          { name: name, path: `/modelos/${vehicle.slug}/` },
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
            <span className="block">{profile?.brand ?? vehicle.brand}</span>
            <span className="title-accent">{profile?.model ?? vehicle.model}.</span>
          </h1>
          <ul className="mt-5 flex flex-wrap gap-2 text-[13px] font-semibold">
            {latest && latest.rank != null ? (
              <li className="rounded-[8px] bg-accent px-3 py-1.5 text-white">
                #{latest.rank} en {latest.period_label}
              </li>
            ) : vehicle.sales.rank_2026_ytd != null ? (
              <li className="rounded-[8px] bg-accent px-3 py-1.5 text-white">
                {formatRank(vehicle.sales.rank_2026_ytd)} en enero-agosto 2026
              </li>
            ) : null}
            <li className="rounded-[8px] border border-line bg-card px-3 py-1.5 text-ink-soft">
              {bodyType}
            </li>
            <li className="rounded-[8px] border border-line bg-card px-3 py-1.5 text-ink-soft">
              Origen {origin}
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
          {image ? <ImageCredit image={image} withDisclaimer className="mt-2" /> : null}
        </div>

        <div className="lg:col-start-1">
          <p className="text-lg leading-relaxed text-muted">{description}</p>
          <Disclaimer className="mt-5" />
          {loaded?.isExample ? <ExampleBanner /> : null}
          <a href="#calcular" className="cta mt-6">
            {cta}
            <ArrowRight size={16} aria-hidden />
          </a>
        </div>
      </header>

      <SalesSection vehicle={vehicle} profile={profile} />
      <PriceSection vehicle={vehicle} profile={profile} />
      <ValuationSection vehicle={vehicle} profile={profile} />

      <section className="mt-12 scroll-mt-32" id="calcular">
        <div className="mx-auto max-w-[68ch]">
          <Calculator
            defaultYear={String(YEAR)}
            heading={`Estimar patente ${YEAR}`}
            submitLabel={cta}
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

      <TechSection vehicle={vehicle} profile={profile} />
      <EquipmentSection profile={profile} />
      <ConsumptionSection profile={profile} />
      <ProsConsSection profile={profile} />
      <FaqSection profile={profile} />
      <SourcesSection profile={profile} />

      <section className="mt-16">
        <h2 className="heading">Modelos relacionados</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <li key={item.vehicle.slug}>
              <VehicleCard vehicle={item.vehicle} variant="compact" />
              {item.reason ? (
                <p className="mt-2 text-xs leading-relaxed text-muted">{item.reason}</p>
              ) : null}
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

      <UpdatedLine profile={profile} />
    </article>
  );
}
