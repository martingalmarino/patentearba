// Tests de la lógica de cálculo. Correr con: npm test
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  USED_BASE_COEFFICIENT,
  calculateTax,
  classifyVehicle,
  paymentOptions,
  taxableBase,
} from "./calc.ts";

describe("clasificación 2027 (Ley 15.762, arts. 33 y 34)", () => {
  it("autos 2017-2027 los cobra ARBA", () => {
    assert.equal(classifyVehicle("auto", 2017), "arba");
    assert.equal(classifyVehicle("auto", 2027), "arba");
  });
  it("modelos 1990-2016 están municipalizados en 2027", () => {
    assert.equal(classifyVehicle("auto", 2016), "municipal");
    assert.equal(classifyVehicle("auto", 2015), "municipal");
    assert.equal(classifyVehicle("auto", 1990), "municipal");
  });
  it("anteriores a 1990 quedan fuera de la escala", () => {
    assert.equal(classifyVehicle("auto", 1989), "out-of-range");
  });
  it("motos no tienen categoría en el art. 33, sin importar el año", () => {
    assert.equal(classifyVehicle("moto", 2024), "moto");
    assert.equal(classifyVehicle("moto", 2010), "moto");
  });
});

describe("base imponible (art. 35: valuación × 0,95)", () => {
  it("aplica 0,95 a la valuación", () => {
    assert.equal(taxableBase(20_000_000), 19_000_000);
    assert.equal(taxableBase(16_000_000, false), 15_200_000);
  });
  it("si el monto cargado ya es la base imponible, no aplica el 0,95", () => {
    assert.equal(taxableBase(16_000_000, true), 16_000_000);
    assert.equal(calculateTax(taxableBase(16_000_000, true)).tax, 179_000);
    assert.equal(calculateTax(taxableBase(16_000_000, false)).tax, 163_000);
  });
});

describe("0 km", () => {
  it("no aplica coeficiente 0,80: la Ley Impositiva no lo fija", () => {
    const fiscal = 10_000_000;
    assert.equal(USED_BASE_COEFFICIENT, 0.95);
    assert.equal(taxableBase(fiscal), 9_500_000);
    assert.notEqual(taxableBase(fiscal), Math.round(fiscal * 0.8));
  });
});

describe("escala art. 33 inc. A", () => {
  it("tramo 1: 1% del valor", () => {
    assert.equal(calculateTax(10_000_000).tax, 100_000);
    assert.equal(calculateTax(14_100_000).tax, 141_000);
  });
  it("tramo 2: 141.000 + 2% del excedente", () => {
    assert.equal(calculateTax(16_000_000).tax, 141_000 + 0.02 * 1_900_000);
    assert.equal(calculateTax(18_700_000).tax, 233_000);
  });
  it("tramo 3: 233.000 + 3% del excedente", () => {
    assert.equal(calculateTax(20_000_000).tax, 233_000 + 0.03 * 1_300_000);
    assert.equal(calculateTax(26_100_000).tax, 455_000);
  });
  it("tramo 4: 455.000 + 4% del excedente", () => {
    assert.equal(calculateTax(30_000_000).tax, 455_000 + 0.04 * 3_900_000);
    assert.equal(calculateTax(53_900_000).tax, 1_567_000);
  });
  it("tramo 5: 1.567.000 + 4,5% del excedente", () => {
    assert.equal(calculateTax(60_000_000).tax, 1_567_000 + 0.045 * 6_100_000);
  });
});

describe("descuentos de referencia 2026 (Res. 39/2026, no acumulables; 2027 a verificar)", () => {
  it("15% anual, 10% por cuota en término, 10 cuotas", () => {
    const o = paymentOptions(1_000_000);
    assert.equal(o.annualWithDiscount, 850_000);
    assert.equal(o.annualSaving, 150_000);
    assert.equal(o.installment, 100_000);
    assert.equal(o.installmentWithBonus, 90_000);
    assert.equal(o.installmentsTotalWithBonus, 900_000);
  });
});
