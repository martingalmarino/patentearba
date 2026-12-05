import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import {
  RELATED_BLOCK_SIZE,
  auditRelatedModels,
  listPriceSourceNotes,
  resolveFichaRelated,
} from "./ficha-blocks.ts";

const dataset = JSON.parse(
  readFileSync(new URL("../data/vehicles-v2.json", import.meta.url), "utf8"),
) as {
  vehicles: {
    slug: string;
    brand: string;
    related_models: { slug: string; reason: string }[];
    versions: {
      list_price: {
        amount: number | null;
        as_of: string | null;
        source_id: string | null;
        verification_status: string;
      };
    }[];
    sources: { id: string; name: string; url: string }[];
  }[];
  sources: { id: string; name: string; url: string }[];
};

describe("nota de fuente del precio de lista", () => {
  const source = {
    id: "vw-ldp-noviembre-2026",
    name: "Volkswagen Argentina — Lista de precios noviembre 2026, publicada por Autoblog",
    url: "https://autoblog.com.ar/wp-content/uploads/2026/11/LDP-Noviembre-2026.pdf",
  };

  it("arma «Lista nov-2026, fuente» y conserva la URL", () => {
    const notes = listPriceSourceNotes(
      [
        {
          list_price: {
            amount: 53133050,
            as_of: "2026-11-01",
            source_id: source.id,
            verification_status: "verified",
          },
        },
        {
          list_price: {
            amount: 62702050,
            as_of: "2026-11-01",
            source_id: source.id,
            verification_status: "verified",
          },
        },
      ],
      (id) => (id === source.id ? source : undefined),
    );
    assert.equal(notes.length, 1);
    assert.equal(notes[0]?.label, "Lista nov-2026, fuente");
    assert.equal(notes[0]?.url, source.url);
  });

  it("no muestra nota si el precio no está verificado o no hay fuente", () => {
    const notes = listPriceSourceNotes(
      [
        {
          list_price: {
            amount: null,
            as_of: "2026-12-04",
            source_id: "baic",
            verification_status: "a_verificar",
          },
        },
        {
          list_price: {
            amount: 100,
            as_of: "2026-12-01",
            source_id: null,
            verification_status: "verified",
          },
        },
      ],
      () => source,
    );
    assert.deepEqual(notes, []);
  });

  it("si la fuente no trae URL, deja el nombre sin link", () => {
    const notes = listPriceSourceNotes(
      [
        {
          list_price: {
            amount: 10,
            as_of: null,
            source_id: "sin-url",
            verification_status: "verified",
          },
        },
      ],
      () => ({ id: "sin-url", name: "Lista interna", url: "  " }),
    );
    assert.equal(notes[0]?.label, "Fuente");
    assert.equal(notes[0]?.url, null);
  });
});

describe("modelos relacionados", () => {
  const catalog = [
    { slug: "a" },
    { slug: "b" },
    { slug: "c" },
    { slug: "d" },
    { slug: "e" },
  ];

  it("usa related_models y descarta slugs que no existen", () => {
    const related = resolveFichaRelated(
      "a",
      [
        { slug: "c", reason: "mismo segmento" },
        { slug: "no-existe", reason: "propuesto" },
        { slug: "a", reason: "la propia ficha" },
        { slug: "e", reason: "misma marca" },
      ],
      catalog,
    );
    assert.deepEqual(
      related.map((item) => ({ slug: item.item.slug, reason: item.reason })),
      [
        { slug: "c", reason: "mismo segmento" },
        { slug: "e", reason: "misma marca" },
        { slug: "b", reason: null },
      ],
    );
  });

  it("completa con vecinos de ranking si quedan menos de 3", () => {
    const related = resolveFichaRelated(
      "b",
      [
        { slug: "c", reason: "alternativa" },
        { slug: "fantasma", reason: "no está" },
      ],
      catalog,
      RELATED_BLOCK_SIZE,
    );
    assert.deepEqual(
      related.map((item) => ({ slug: item.item.slug, reason: item.reason })),
      [
        { slug: "c", reason: "alternativa" },
        { slug: "d", reason: null },
        { slug: "e", reason: null },
      ],
    );
  });

  it("no agrega vecinos si related_models ya cubre el bloque", () => {
    const related = resolveFichaRelated(
      "a",
      [
        { slug: "e", reason: "1" },
        { slug: "d", reason: "2" },
        { slug: "c", reason: "3" },
        { slug: "b", reason: "4" },
      ],
      catalog,
    );
    assert.deepEqual(
      related.map((item) => item.item.slug),
      ["e", "d", "c", "b"],
    );
  });

  it("audita el dataset: vacíos y slugs inexistentes", () => {
    const audit = auditRelatedModels(dataset.vehicles);
    assert.equal(audit.total, 30);
    assert.equal(audit.empty, 0);
    assert.equal(audit.withMissingSlugs, 0);
    assert.equal(audit.either, 0);
  });
});
