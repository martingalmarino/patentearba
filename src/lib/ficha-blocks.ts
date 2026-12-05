/**
 * Bloques de la ficha que no están en el JSON-LD:
 * la nota corta de fuente del precio de lista y «Modelos relacionados».
 *
 * El mínimo del bloque relacionado es 3: es lo que hoy muestra el listado
 * por vecinos de ranking. Si related_models resuelve menos, se completa
 * con esos vecinos, sin duplicar ni incluir la ficha actual.
 */

const LIST_PRICE_MONTHS = [
  "ene",
  "feb",
  "mar",
  "abr",
  "may",
  "jun",
  "jul",
  "ago",
  "sep",
  "oct",
  "nov",
  "dic",
] as const;

/** Tarjetas que el bloque muestra cuando no hay relacionados suficientes. */
export const RELATED_BLOCK_SIZE = 3;

export type ListPriceSourceNote = {
  id: string;
  /** Ej. «Lista nov-2026, fuente». Sin nombre: el nombre va aparte para poder linkearlo. */
  label: string;
  name: string;
  url: string | null;
};

type PricedVersion = {
  list_price: {
    amount: number | null;
    as_of: string | null;
    source_id: string | null;
    verification_status: string;
  };
};

type SourceRef = {
  id: string;
  name: string;
  url: string;
};

export function listPriceMonthLabel(asOf: string | null | undefined): string | null {
  if (!asOf) return null;
  const match = /^(\d{4})-(\d{2})/.exec(asOf);
  if (!match) return null;
  const month = LIST_PRICE_MONTHS[Number(match[2]) - 1];
  if (!month) return null;
  return `${month}-${match[1]}`;
}

/**
 * Una nota por fuente y mes, solo con precio de lista verificado y fuente resuelta.
 * Sin precio verificado o sin fuente, no hay nota (no se reserva espacio vacío).
 */
export function listPriceSourceNotes(
  versions: PricedVersion[],
  resolveSource: (sourceId: string | null) => SourceRef | undefined,
): ListPriceSourceNote[] {
  const notes: ListPriceSourceNote[] = [];
  const seen = new Set<string>();

  for (const version of versions) {
    const price = version.list_price;
    if (price.verification_status !== "verified" || price.amount == null) continue;
    if (!price.source_id) continue;
    const source = resolveSource(price.source_id);
    if (!source || !source.name.trim()) continue;

    const month = listPriceMonthLabel(price.as_of);
    const id = `${source.id}|${month ?? ""}`;
    if (seen.has(id)) continue;
    seen.add(id);

    const url = source.url.trim();
    notes.push({
      id,
      label: month ? `Lista ${month}, fuente` : "Fuente",
      name: source.name.trim(),
      url: url ? url : null,
    });
  }

  return notes;
}

export type RelatedRef = {
  slug: string;
  reason: string;
};

export type ResolvedRelated<T extends { slug: string }> = {
  item: T;
  reason: string | null;
};

/**
 * related_models primero (slugs que no existen se ignoran).
 * Si quedan menos de `minimum`, completa con los siguientes del catálogo
 * (orden de ranking), sin repetir ni incluir la ficha actual.
 */
export function resolveFichaRelated<T extends { slug: string }>(
  currentSlug: string,
  related: RelatedRef[],
  catalog: T[],
  minimum = RELATED_BLOCK_SIZE,
): ResolvedRelated<T>[] {
  const bySlug = new Map(catalog.map((item) => [item.slug, item]));
  const chosen: ResolvedRelated<T>[] = [];
  const seen = new Set<string>([currentSlug]);

  for (const entry of related) {
    if (seen.has(entry.slug)) continue;
    const match = bySlug.get(entry.slug);
    if (!match) continue;
    seen.add(entry.slug);
    chosen.push({ item: match, reason: entry.reason });
  }

  if (chosen.length >= minimum) return chosen;

  const index = catalog.findIndex((item) => item.slug === currentSlug);
  if (index < 0) return chosen;

  for (let offset = 1; chosen.length < minimum && offset < catalog.length; offset += 1) {
    const next = catalog[(index + offset) % catalog.length];
    if (seen.has(next.slug)) continue;
    seen.add(next.slug);
    chosen.push({ item: next, reason: null });
  }

  return chosen;
}

export type RelatedModelsAudit = {
  total: number;
  empty: number;
  withMissingSlugs: number;
  /** Fichas con related_models vacío o con al menos un slug que no existe. */
  either: number;
  emptySlugs: string[];
  missing: { slug: string; missingSlugs: string[] }[];
};

export function auditRelatedModels(
  vehicles: { slug: string; related_models: { slug: string }[] }[],
): RelatedModelsAudit {
  const slugs = new Set(vehicles.map((vehicle) => vehicle.slug));
  const emptySlugs: string[] = [];
  const missing: { slug: string; missingSlugs: string[] }[] = [];

  for (const vehicle of vehicles) {
    if (vehicle.related_models.length === 0) emptySlugs.push(vehicle.slug);
    const missingSlugs = vehicle.related_models
      .map((item) => item.slug)
      .filter((slug) => !slugs.has(slug));
    if (missingSlugs.length > 0) missing.push({ slug: vehicle.slug, missingSlugs });
  }

  const eitherSlugs = new Set([...emptySlugs, ...missing.map((item) => item.slug)]);

  return {
    total: vehicles.length,
    empty: emptySlugs.length,
    withMissingSlugs: missing.length,
    either: eitherSlugs.size,
    emptySlugs,
    missing,
  };
}
