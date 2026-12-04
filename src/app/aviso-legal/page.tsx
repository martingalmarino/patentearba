import type { Metadata } from "next";
import { AUTHOR_NAME, SITE_NAME } from "@/lib/site";
import { JsonLd, breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Aviso legal del simulador de patente",
  description:
    "Aviso legal de Patente PBA: límites de la estimación, fuentes oficiales y responsabilidad sobre el impuesto automotor de ARBA.",
  path: "/aviso-legal/",
});

export default function LegalPage() {
  return (
    <article className="mx-auto max-w-[68ch] px-4 py-14">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "Aviso legal", path: "/aviso-legal/" },
        ])}
      />
      <h1 className="title title-page">Aviso legal</h1>
      <p className="mt-5 leading-relaxed text-ink-soft">
        {SITE_NAME} publica una estimación del impuesto automotor de la Provincia de
        Buenos Aires. No es un organismo público, no emite liquidaciones y no
        sustituye la boleta de ARBA.
      </p>
      <h2 className="mt-10 heading">Naturaleza de la información</h2>
      <p className="mt-4 leading-relaxed text-ink-soft">
        Los tramos, las alícuotas y el coeficiente de 0,95 sobre la valuación
        fiscal (Ley 15.558, arts. 33 y 35) se documentan en el propio cálculo para
        que puedas auditarlos. La herramienta no estima la valuación fiscal por
        antigüedad: tenés que cargar la que asigna ARBA. No calcula motocicletas
        ni los modelos-año 1990 a 2015, que cobra el municipio (art. 34).
      </p>
      <p className="mt-4 leading-relaxed text-ink-soft">
        Los descuentos que se muestran (15% por pago anual y 10% por cuota en
        término con buen cumplimiento, no acumulables) surgen de la Resolución
        39/2026 del Ministerio de Economía de la Provincia. Sus condiciones, fechas
        y porcentajes pueden cambiar cada período y los aplica ARBA en la boleta.
      </p>
      <h2 className="mt-10 heading">Fuentes</h2>
      <p className="mt-4 leading-relaxed text-ink-soft">
        Para información oficial consultá{" "}
        <a
          href="https://www.arba.gob.ar"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:text-accent-hover"
        >
          arba.gob.ar
        </a>{" "}
        y las valuaciones de{" "}
        <a
          href="https://www.dnrpa.gov.ar"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:text-accent-hover"
        >
          DNRPA
        </a>
        . Si hay contradicción, prevalece el acto administrativo o la boleta.
      </p>
      <h2 className="mt-10 heading">Responsabilidad</h2>
      <p className="mt-4 leading-relaxed text-ink-soft">
        {AUTHOR_NAME} no se hace responsable por pagos, recargos, transferencias o
        decisiones tomadas solo con esta estimación. El contenido es informativo y
        no constituye asesoramiento legal, contable ni fiscal.
      </p>
      <h2 className="mt-10 heading">Marcas</h2>
      <p className="mt-4 leading-relaxed text-ink-soft">
        ARBA, DNRPA y Provincia de Buenos Aires son denominaciones de sus
        titulares. Se usan para describir el impuesto al que se refiere la
        calculadora, no para sugerir respaldo, licencia ni asociación.
      </p>
    </article>
  );
}
