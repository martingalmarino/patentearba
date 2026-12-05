import { SITE_URL } from "@/lib/site";
import {
  entryVersion,
  tractionLabel,
  verifiedListPrices,
  type VehicleV2,
} from "@/lib/vehicle-extended";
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

function defined<T extends Record<string, unknown>>(value: T): T {
  return Object.fromEntries(
    Object.entries(value).filter(([, item]) => item != null && item !== ""),
  ) as T;
}

export function imageObjectJsonLd(image: VehicleImage, name: string) {
  return defined({
    "@type": "ImageObject",
    url: `${SITE_URL}${image.src}`,
    contentUrl: `${SITE_URL}${image.src}`,
    width: image.width,
    height: image.height,
    caption: image.alt,
    name: `Foto de ${name}`,
    creator: image.credit ? { "@type": "Person", name: image.credit } : undefined,
    creditText: image.credit && image.license ? `${image.credit} / ${image.license}` : undefined,
    copyrightNotice: image.credit,
    license: image.licenseUrl ?? image.sourceUrl,
    acquireLicensePage: image.sourceUrl,
  });
}

const LIST_PRICE_DESCRIPTION = "Precio sugerido de lista, no valuación fiscal.";

function listOffer(vehicle: Vehicle, profile?: VehicleV2) {
  const verified = profile ? verifiedListPrices(profile) : [];
  const low = verified.length > 0 ? Math.min(...verified) : vehicle.price_reference.from;
  const high = verified.length > 0 ? Math.max(...verified) : vehicle.price_reference.to;
  if (low == null || high == null) return undefined;
  return {
    "@type": "AggregateOffer",
    priceCurrency: "ARS",
    lowPrice: low,
    highPrice: high,
    offerCount: verified.length > 0 ? verified.length : 2,
    description: LIST_PRICE_DESCRIPTION,
  };
}

function engineFromProfile(profile: VehicleV2) {
  const version = entryVersion(profile);
  if (!version) return undefined;
  const power = version.combined_power_cv ?? version.power_cv;
  const torque = version.combined_torque_nm ?? version.torque_nm;
  const engine = defined({
    "@type": "EngineSpecification",
    name: version.engine,
    engineDisplacement:
      version.displacement_cc != null
        ? quantitative({ min: version.displacement_cc, max: version.displacement_cc }, { unitCode: "CMQ" })
        : undefined,
    enginePower:
      power != null ? quantitative({ min: power, max: power }, { unitText: "CV" }) : undefined,
    torque:
      torque != null ? quantitative({ min: torque, max: torque }, { unitText: "Nm" }) : undefined,
    fuelType: version.fuel_label,
  });
  return engine.name || engine.enginePower || engine.fuelType ? engine : undefined;
}

function engineFromLegacy(vehicle: Vehicle) {
  const specs = vehicle.technical_specs;
  const displacement = parseRange(specs.displacement_cc);
  const power = parseRange(specs.power_cv);
  const engine = defined({
    "@type": "EngineSpecification",
    name: specs.engine,
    engineDisplacement: displacement
      ? quantitative(displacement, { unitCode: "CMQ" })
      : undefined,
    enginePower: power ? quantitative(power, { unitText: "CV" }) : undefined,
    fuelType: specs.fuel,
  });
  return Object.keys(engine).length > 1 ? engine : undefined;
}

/**
 * `Car` sin offers: la patente estimada no es un precio de schema.org.
 * No se emiten propiedades null. El precio de lista va en `productJsonLd`.
 */
export function carJsonLd(vehicle: Vehicle, image?: VehicleImage, profile?: VehicleV2) {
  const name = vehicleDisplayName(vehicle);
  const description = profile?.short_description ?? vehicle.short_description;
  const bodyType = profile?.body_type ?? vehicle.body_type;
  const specs = vehicle.technical_specs;
  const version = profile ? entryVersion(profile) : undefined;
  const airbags = profile ? null : parseRange(specs.airbags);
  const engine = profile ? engineFromProfile(profile) : engineFromLegacy(vehicle);
  const trunk = profile?.dimensions.trunk_l;

  return defined({
    "@context": "https://schema.org",
    "@type": "Car",
    name,
    brand: { "@type": "Brand", name: profile?.brand ?? vehicle.brand },
    model: profile?.model ?? vehicle.model,
    manufacturer: { "@type": "Organization", name: profile?.brand ?? vehicle.brand },
    bodyType,
    vehicleConfiguration: bodyType,
    description,
    url: `${SITE_URL}/modelos/${vehicle.slug}/`,
    countryOfAssembly: profile?.origin ?? vehicle.origin,
    fuelType: profile ? version?.fuel_label : specs.fuel,
    vehicleTransmission: profile ? version?.transmission_label : specs.transmission,
    driveWheelConfiguration: profile
      ? tractionLabel(version?.traction ?? null)
      : specs.traction,
    numberOfAirbags: airbags && airbags.min === airbags.max ? airbags.min : undefined,
    cargoVolume:
      typeof trunk === "number"
        ? { "@type": "QuantitativeValue", value: trunk, unitCode: "LTR" }
        : !profile && typeof specs.trunk_l === "number"
          ? { "@type": "QuantitativeValue", value: specs.trunk_l, unitCode: "LTR" }
          : undefined,
    vehicleEngine: engine,
    image: image ? imageObjectJsonLd(image, name) : undefined,
  });
}

/** Product + AggregateOffer solo del precio de lista verificado. */
export function productJsonLd(vehicle: Vehicle, image?: VehicleImage, profile?: VehicleV2) {
  const name = vehicleDisplayName(vehicle);
  const offers = listOffer(vehicle, profile);
  return defined({
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    brand: { "@type": "Brand", name: profile?.brand ?? vehicle.brand },
    description: `${profile?.short_description ?? vehicle.short_description} ${LIST_PRICE_DESCRIPTION}`,
    url: `${SITE_URL}/modelos/${vehicle.slug}/`,
    image: image ? imageObjectJsonLd(image, name) : undefined,
    offers,
  });
}
