import { SITE_URL } from "@/lib/site";
import {
  type Vehicle,
  type VehicleImage,
  vehicleDisplayName,
} from "@/lib/vehicles";

/** "2393-2755" -> { min: 2393, max: 2755 }; "1498" o 1498 -> { min: 1498, max: 1498 }. */
function parseRange(value: string | number | null): { min: number; max: number } | null {
  if (value == null || value === "") return null;
  if (typeof value === "number") return { min: value, max: value };
  const match = value.trim().match(/^(\d+(?:[.,]\d+)?)(?:\s*-\s*(\d+(?:[.,]\d+)?))?$/);
  if (!match) return null;
  const min = Number(match[1].replace(",", "."));
  const max = Number((match[2] ?? match[1]).replace(",", "."));
  return Number.isFinite(min) && Number.isFinite(max) ? { min, max } : null;
}

function quantitative(
  range: { min: number; max: number },
  extra: Record<string, unknown>,
) {
  return range.min === range.max
    ? { "@type": "QuantitativeValue", value: range.min, ...extra }
    : { "@type": "QuantitativeValue", minValue: range.min, maxValue: range.max, ...extra };
}

export function imageObjectJsonLd(image: VehicleImage, name: string) {
  return {
    "@type": "ImageObject",
    url: `${SITE_URL}${image.src}`,
    contentUrl: `${SITE_URL}${image.src}`,
    width: image.width,
    height: image.height,
    caption: image.alt,
    name: `Foto de ${name}`,
    creator: { "@type": "Person", name: image.credit },
    creditText: `${image.credit} / ${image.license}`,
    copyrightNotice: image.credit,
    license: image.licenseUrl ?? image.sourceUrl,
    acquireLicensePage: image.sourceUrl,
  };
}

/**
 * Schema de la ficha. Usa `Car` (subtipo de Vehicle) y SOLO propiedades con
 * datos reales del dataset; las specs con rango (ej. "150-224") se emiten como
 * minValue/maxValue. Se mantiene `offers` como AggregateOffer del "precio
 * sugerido de lista" que ya estaba en producción (decisión editorial abierta).
 */
export function vehicleJsonLd(vehicle: Vehicle, image?: VehicleImage) {
  const name = vehicleDisplayName(vehicle);
  const specs = vehicle.technical_specs;
  const displacement = parseRange(specs.displacement_cc);
  const power = parseRange(specs.power_cv);
  const airbags = parseRange(specs.airbags);

  const engine = {
    "@type": "EngineSpecification",
    name: specs.engine,
    ...(displacement
      ? { engineDisplacement: quantitative(displacement, { unitCode: "CMQ" }) }
      : {}),
    ...(power ? { enginePower: quantitative(power, { unitText: "CV" }) } : {}),
    ...(specs.fuel ? { fuelType: specs.fuel } : {}),
  };

  return {
    "@context": "https://schema.org",
    "@type": "Car",
    name,
    brand: { "@type": "Brand", name: vehicle.brand },
    model: vehicle.model,
    manufacturer: { "@type": "Organization", name: vehicle.brand },
    bodyType: vehicle.body_type,
    vehicleConfiguration: vehicle.body_type,
    description: vehicle.short_description,
    url: `${SITE_URL}/modelos/${vehicle.slug}/`,
    countryOfAssembly: vehicle.origin,
    ...(specs.fuel ? { fuelType: specs.fuel } : {}),
    ...(specs.transmission ? { vehicleTransmission: specs.transmission } : {}),
    ...(specs.traction ? { driveWheelConfiguration: specs.traction } : {}),
    ...(airbags && airbags.min === airbags.max ? { numberOfAirbags: airbags.min } : {}),
    ...(typeof specs.trunk_l === "number"
      ? { cargoVolume: { "@type": "QuantitativeValue", value: specs.trunk_l, unitCode: "LTR" } }
      : {}),
    vehicleEngine: engine,
    ...(image ? { image: imageObjectJsonLd(image, name) } : {}),
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "ARS",
      lowPrice: vehicle.price_reference.from,
      highPrice: vehicle.price_reference.to,
      offerCount: 2,
      description: vehicle.price_reference.type,
    },
  };
}
