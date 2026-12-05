import type { Metadata } from "next";
import { ImageCredit } from "@/components/modelos/ImageCredit";
import { VehicleCard } from "@/components/modelos/VehicleCard";
import {
  JsonLd,
  breadcrumbJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { imageObjectJsonLd } from "@/lib/vehicle-schema";
import { bodyFilterId, bodyFilterLabel, type BodyFilterId } from "@/lib/vehicles";
import {
  getSortedVehiclesV2,
  publishableImage,
  vehicleV2Name,
  vehiclesV2Dataset,
} from "@/lib/vehicles-v2";

export const metadata: Metadata = buildPageMetadata({
  title: "Autos más vendidos y patente ARBA 2026",
  description:
    "Ranking de los autos más patentados en Argentina 2025-2026. Entrá a cada ficha y estimá la patente ARBA en la Provincia de Buenos Aires.",
  path: "/modelos/",
  keywords: [
    "autos más vendidos Argentina",
    "patente ARBA por modelo",
    "ranking patentamientos 2026",
    "calcular patente Hilux Cronos",
  ],
});

const vehicles = getSortedVehiclesV2();

const collectionLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Autos más vendidos y patente ARBA 2026",
  description:
    "Modelos de mayor volumen de patentamientos en Argentina con estimación de impuesto automotor ARBA.",
  url: `${SITE_URL}/modelos/`,
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: vehicles.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: vehicles.map((vehicle, index) => {
      const image = publishableImage(vehicle);
      const imageLd = image ? imageObjectJsonLd(image, vehicleV2Name(vehicle)) : undefined;
      return {
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_URL}/modelos/${vehicle.slug}/`,
        name: vehicleV2Name(vehicle),
        ...(imageLd ? { image: imageLd } : {}),
      };
    }),
  },
};

const FILTER_ORDER: BodyFilterId[] = [
  "suv",
  "pickup",
  "hatchback",
  "sedan",
  "utilitario",
  "otro",
];

const filterCounts = vehicles.reduce<Partial<Record<BodyFilterId, number>>>((counts, vehicle) => {
  const id = bodyFilterId(vehicle.body_type);
  counts[id] = (counts[id] ?? 0) + 1;
  return counts;
}, {});

const activeFilters = FILTER_ORDER.filter((id) => (filterCounts[id] ?? 0) > 0);

const credited = vehicles.flatMap((vehicle) => {
  const image = publishableImage(vehicle);
  return image ? [{ vehicle, image }] : [];
});

export default function ModelosIndexPage() {
  return (
    <article className="mx-auto max-w-6xl px-4 py-10 md:py-14">
      <JsonLd data={collectionLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "Modelos", path: "/modelos/" },
        ])}
      />

      <header className="max-w-3xl">
        <h1 className="title title-page">
          <span className="block">Autos más vendidos</span>
          <span className="title-accent">y su patente ARBA.</span>
        </h1>
        <p className="mt-4 max-w-[62ch] text-muted">
          Ranking editorial de los modelos con más patentamientos en 2025 y en el
          acumulado enero-noviembre 2026. En cada ficha podés estimar el impuesto automotor de la
          Provincia de Buenos Aires.
        </p>
        <p className="mt-3 max-w-[62ch] text-sm text-muted">
          Los precios son sugeridos de lista. No son la valuación fiscal que usa ARBA.
        </p>
      </header>

      <div className="modelos-browser">
        <div className="mt-8 flex flex-wrap gap-2" role="radiogroup" aria-label="Filtrar por tipo">
          <input className="tipo-input" type="radio" name="tipo" id="tipo-todos" defaultChecked />
          <label className="tipo-label" htmlFor="tipo-todos">
            Todos <span className="tabular-nums">{vehicles.length}</span>
          </label>
          {activeFilters.map((id) => (
            <span key={id} className="contents">
              <input className="tipo-input" type="radio" name="tipo" id={`tipo-${id}`} />
              <label className="tipo-label" htmlFor={`tipo-${id}`}>
                {bodyFilterLabel(id)}{" "}
                <span className="tabular-nums">{filterCounts[id]}</span>
              </label>
            </span>
          ))}
        </div>

        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {vehicles.map((vehicle, index) => (
            <li key={vehicle.slug} data-tipo={bodyFilterId(vehicle.body_type)}>
              <VehicleCard vehicle={vehicle} priority={index < 2} />
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted">
        {vehiclesV2Dataset.selection_method} Actualizado{" "}
        {vehiclesV2Dataset.generated_at}.
      </p>

      {credited.length > 0 ? (
        <section id="creditos" className="mt-10 max-w-3xl scroll-mt-32 border-t border-line pt-6">
          <h2 className="text-sm font-semibold text-ink">Créditos de las fotos</h2>
          <p className="mt-1 text-xs text-muted">
            Fotos con licencia libre, ilustrativas: pueden no coincidir con la versión o el
            año exactos de cada modelo.
          </p>
          <ul className="mt-3 grid gap-1.5">
            {credited.map(({ vehicle, image }) => (
              <li key={vehicle.slug} className="text-xs text-muted">
                <span className="font-medium text-ink-soft">{vehicleV2Name(vehicle)}.</span>{" "}
                <ImageCredit image={image} className="inline" />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
