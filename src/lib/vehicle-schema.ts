import { SITE_URL } from "@/lib/site";
import {
  getEntryVersion,
  tractionLabel,
  verifiedListPrices,
  type VehicleImage,
  type VehicleV2,
} from "@/lib/vehicles-v2";

function quantitative(
  range: { min: number; max: number },
  extra: Record<string, unknown>,
) {
  return range.min === range.max
    ? { "@type": "QuantitativeValue", value: range.min, ...extra }
    : { "@type": "QuantitativeValue", minValue: range.min, maxValue: range.max, ...extra };
}

function defined<T extends Record<string, unknown>>(value: T): T {
  return Object.fromEntries(
    Object.entries(value).filter(([, item]) => item != null && item !== ""),
  ) as T;
}

export function imageObjectJsonLd(image: VehicleImage, name: string) {
  if (!image.url) return undefined;
  return defined({
    "@type": "ImageObject",
    url: image.url,
    contentUrl: image.url,
    caption: image.alt,
    name: `Foto de ${name}`,
    creator: image.author ? { "@type": "Person", name: image.author } : undefined,
    creditText: image.author ? `${image.author} / ${image.license}` : undefined,
    copyrightNotice: image.author ?? undefined,
    license: image.license_url ?? undefined,
    acquireLicensePage: image.page_url ?? undefined,
  });
}

const LIST_PRICE_DESCRIPTION = "Precio sugerido de lista, no valuación fiscal.";

/**
 * AggregateOffer solo con precios de lista verificados.
 * Sin precio (amount null o a verificar) no hay `offers`: nunca se emite un precio null.
 */
function listOffer(vehicle: VehicleV2) {
  const prices = verifiedListPrices(vehicle);
  if (prices.length === 0) return undefined;
  const currency = prices[0].currency;
  if (prices.some((price) => price.currency !== currency)) return undefined;
  const amounts = prices.map((price) => price.amount);
  const low = Math.min(...amounts);
  const high = Math.max(...amounts);
  return defined({
    "@type": "AggregateOffer",
    priceCurrency: currency,
    lowPrice: low,
    highPrice: high === low ? undefined : high,
    offerCount: prices.length,
    description: LIST_PRICE_DESCRIPTION,
  });
}

function engineFromVehicle(vehicle: VehicleV2) {
  const version = getEntryVersion(vehicle);
  if (!version) return undefined;
  const power = version.combined_power_cv ?? version.power_cv;
  const torque = version.combined_torque_nm ?? version.torque_nm;
  const engine = defined({
    "@type": "EngineSpecification",
    name: version.engine,
    engineDisplacement:
      version.displacement_cc != null
        ? quantitative(
            { min: version.displacement_cc, max: version.displacement_cc },
            { unitCode: "CMQ" },
          )
        : undefined,
    enginePower:
      power != null ? quantitative({ min: power, max: power }, { unitText: "CV" }) : undefined,
    torque:
      torque != null ? quantitative({ min: torque, max: torque }, { unitText: "Nm" }) : undefined,
    fuelType: version.fuel_label,
  });
  return engine.name || engine.enginePower || engine.fuelType ? engine : undefined;
}

/**
 * `Car` sin offers: la patente estimada no es un precio de schema.org.
 * No se emiten propiedades null.
 */
export function carJsonLd(vehicle: VehicleV2, image?: VehicleImage) {
  const name = `${vehicle.brand} ${vehicle.model}`;
  const version = getEntryVersion(vehicle);
  const trunk = vehicle.dimensions.trunk_l;
  const imageLd = image ? imageObjectJsonLd(image, name) : undefined;

  return defined({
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
    fuelType: version?.fuel_label,
    vehicleTransmission: version?.transmission_label,
    driveWheelConfiguration: tractionLabel(version?.traction ?? null),
    cargoVolume:
      typeof trunk === "number"
        ? { "@type": "QuantitativeValue", value: trunk, unitCode: "LTR" }
        : undefined,
    vehicleEngine: engineFromVehicle(vehicle),
    image: imageLd,
  });
}

/** Product. `offers` solo si hay precio de lista verificado. */
export function productJsonLd(vehicle: VehicleV2, image?: VehicleImage) {
  const name = `${vehicle.brand} ${vehicle.model}`;
  const imageLd = image ? imageObjectJsonLd(image, name) : undefined;
  return defined({
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    brand: { "@type": "Brand", name: vehicle.brand },
    description: `${vehicle.short_description} ${LIST_PRICE_DESCRIPTION}`,
    url: `${SITE_URL}/modelos/${vehicle.slug}/`,
    image: imageLd,
    offers: listOffer(vehicle),
  });
}
