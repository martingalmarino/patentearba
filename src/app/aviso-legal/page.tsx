import type { Metadata } from "next";
import { ARBA_URL, AUTHOR_NAME, SITE_NAME } from "@/lib/site";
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
        fiscal (Ley 15.762, Impositiva 2027, arts. 33 y 35) se documentan en el
        propio cálculo para que puedas auditarlos. La herramienta no estima la
        valuación fiscal por antigüedad: tenés que cargar la que asigna ARBA. No
        calcula motocicletas ni los modelos-año 1990 a 2016, que en 2027 cobra el
        municipio (art. 34).
      </p>
      <p className="mt-4 leading-relaxed text-ink-soft">
        Los descuentos que se muestran (15% por pago anual y 10% por cuota en
        término con buen cumplimiento, no acumulables) son los de 2026 y surgen de
        la Resolución 39/2026 del Ministerio de Economía de la Provincia. Para 2027,
        el artículo 37 de la Ley 15.762 autoriza bonificaciones de entre el 10% y el
        35% del impuesto, pero al 1 de enero de 2027 el Ministerio de Economía
        todavía no publicó los porcentajes de este año: quedan a verificar. Los
        descuentos los aplica ARBA en la boleta.
      </p>
      <h2 className="mt-10 heading">Fuentes</h2>
      <p className="mt-4 leading-relaxed text-ink-soft">
        Para información oficial consultá{" "}
        <a
          href={ARBA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:text-accent-hover"
        >
          arba.gov.ar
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
