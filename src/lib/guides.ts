export type Guide = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  updated: string;
  published?: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
  sources: { label: string; href: string }[];
};

const UPDATED = "2027-01-01";

const LEY_15762 = {
  label:
    "Ley 15.762, Impositiva 2027 de la Provincia de Buenos Aires (arts. 33 a 35, 37, 39 y 111), Boletín Oficial PBA N° 30.389 del 30/12/2026",
  href: "https://normas.gba.gob.ar/ar-b/ley/2026/15762/644327",
};

export const guides: Guide[] = [
  {
    slug: "como-se-calcula",
    title: "Cómo se calcula la patente en la Provincia de Buenos Aires en 2027",
    seoTitle: "Cómo se calcula la patente ARBA 2027: tramos",
    description:
      "La patente ARBA 2027 de un auto modelo 2017 a 2027 sale de 5 tramos (1% a 4,5%) aplicados sobre la base imponible. Fórmula, ejemplos y casos especiales.",
    updated: UPDATED,
    published: "2026-12-04",
    intro:
      "La patente de un auto radicado en la Provincia de Buenos Aires se calcula aplicando sobre su base imponible la escala del artículo 33 de la Ley Impositiva 2027 (Ley 15.762): cinco tramos con alícuotas del 1%, 2%, 3%, 4% y 4,5%. Cada tramo suma una cuota fija más un porcentaje sobre lo que excede su límite inferior. Los tramos, las cuotas fijas y las alícuotas son los mismos que regían en 2026, pero la escala ahora rige para automóviles modelo-año 2017 a 2027; las pick-ups afectadas a una actividad económica y los modelos 1990 a 2016 tienen reglas propias, que te explicamos abajo.",
    sections: [
      {
        heading: "La fórmula en una línea",
        paragraphs: [
          "Impuesto anual = cuota fija del tramo + (base imponible − límite inferior del tramo) × alícuota del tramo. Es una escala progresiva: el porcentaje más alto se aplica solo a la parte de la base que supera cada límite, no al valor entero del auto.",
          "Primer tramo: base imponible de hasta $14.100.000. Se paga el 1% de la base, sin cuota fija.",
          "Segundo tramo: más de $14.100.000 y hasta $18.700.000. Se pagan $141.000 más el 2% de lo que exceda $14.100.000.",
          "Tercer tramo: más de $18.700.000 y hasta $26.100.000. Se pagan $233.000 más el 3% de lo que exceda $18.700.000.",
          "Cuarto tramo: más de $26.100.000 y hasta $53.900.000. Se pagan $455.000 más el 4% de lo que exceda $26.100.000.",
          "Quinto tramo: más de $53.900.000. Se pagan $1.567.000 más el 4,5% de lo que exceda $53.900.000.",
          "Un detalle que suele generar dudas: cada cuota fija coincide con el impuesto que paga un auto ubicado justo en el techo del tramo anterior. Por eso la escala no tiene saltos. Si tu base imponible pasa apenas el límite de un tramo, pagás apenas un poco más, no un monto mucho mayor.",
        ],
      },
      {
        heading: "Tres ejemplos con la escala 2027",
        paragraphs: [
          "Base imponible de $12.000.000: cae en el primer tramo, así que el impuesto anual es el 1%, es decir $120.000.",
          "Base imponible de $20.000.000: cae en el tercer tramo. Se toman los $233.000 de cuota fija y se suma el 3% de $1.300.000 (el excedente sobre $18.700.000), que son $39.000. Impuesto anual: $272.000, una alícuota efectiva del 1,36%.",
          "Base imponible de $40.000.000: cae en el cuarto tramo. Son $455.000 de cuota fija más el 4% de $13.900.000 (el excedente sobre $26.100.000), que son $556.000. Impuesto anual: $1.011.000, una alícuota efectiva cercana al 2,5%.",
          "Estos montos son el impuesto anual antes de bonificaciones. En 2026 el impuesto se pagó en 10 cuotas mensuales o en un pago anual, con un 15% de descuento por pago anual en término y un 10% en cada cuota pagada al día. Para 2027, al 1 de enero ARBA todavía no publicó el calendario ni la cantidad de cuotas, y el Ministerio de Economía no fijó los porcentajes de bonificación: quedan a verificar. Además, las cuotas que todavía no vencieron se actualizan por inflación al emitirse (artículo 111 de la Ley 15.762), así que la suma de las cuotas puede no coincidir exactamente con la cuenta anterior.",
        ],
      },
      {
        heading: "Sobre qué número se calcula: la base imponible",
        paragraphs: [
          "La escala no se aplica sobre el precio de mercado ni sobre lo que pagaste por el auto. Para los vehículos usados, el artículo 35 de la Ley 15.762 manda tomar los valores elaborados por la Asociación de Concesionarios de Automotores de la República Argentina (ACARA) y aplicarles un coeficiente de 0,95: el resultado es la base imponible.",
          "Ese valor lo fija ARBA al emitir la primera cuota del año y lo podés consultar con el dominio. En la guía de valuación fiscal te contamos dónde verlo y qué hacer si te parece incorrecto.",
        ],
      },
      {
        heading: "Pick-ups, camionetas y furgones: 1,5% o escala general",
        paragraphs: [
          "Las camionetas, pick-ups, jeeps, furgones y camiones modelo-año 2017 a 2027 con valuación fiscal tributan una alícuota única del 1,5% sobre la base imponible, pero solo si se acredita su afectación efectiva a una actividad económica que requiera usarlas y, cuando corresponda, el pago del impuesto de Sellos por el instrumento de compra (artículo 33, inciso B). ARBA puede verificar esa afectación de oficio con los datos de Ingresos Brutos al emitir la primera cuota.",
          "Si no se acredita la afectación, o si el vehículo se considera suntuario o deportivo, paga con la escala de cinco tramos de los autos. Y la ley agrega una regla a favor del contribuyente: si la escala general da un impuesto menor que el 1,5%, se aplica la escala general.",
          "Ejemplo con base imponible de $10.000.000: la escala da $100.000 y el 1,5% daría $150.000, así que corresponde la escala ($100.000). Con base de $30.000.000 afectada a una actividad: la escala daría $611.000 y el 1,5% da $450.000, así que se paga el 1,5%.",
          "Los vehículos de ese grupo que no tienen valuación fiscal asignada, igual que los acoplados, casillas rodantes y similares, pagan montos fijos según el modelo-año y la categoría de peso que fija la misma ley.",
        ],
      },
      {
        heading: "Autos modelo 1990 a 2016: la patente es municipal",
        paragraphs: [
          "Para 2027, el artículo 34 de la Ley 15.762 transfiere a los municipios el impuesto de los vehículos modelo-año 1990 a 2016, en los términos del Capítulo III de la Ley 13.010. Para los que tienen valuación fiscal se usa la misma escala de cinco tramos, pero la boleta, el cobro y el calendario quedan a cargo del municipio donde está radicado el vehículo, no de ARBA.",
          "La Ley 13.010 (artículo 13) prevé además que el municipio bonifique al menos el 50% de ese impuesto a quienes acrediten el seguro obligatorio y la VTV al día, en la forma que fije cada comuna. Para saber si tu dominio está municipalizado, ARBA tiene una consulta de dominios municipalizados en su web.",
          "Los modelos anteriores a 1990 no aparecen en ninguno de los dos artículos. Si tenés uno, consultá en tu municipio y en ARBA qué te corresponde.",
        ],
      },
      {
        heading: "Qué pasa con las motos",
        paragraphs: [
          "Las motocicletas no figuran en ninguna de las categorías del artículo 33, así que esta escala no se les aplica. En la provincia, la patente de una moto la fija y la cobra el municipio de radicación según su propia ordenanza. Lo explicamos en detalle en la guía de motos.",
        ],
      },
      {
        heading: "Cómo usar la calculadora de este sitio",
        paragraphs: [
          "La calculadora aplica la escala del artículo 33 A) sobre el número que cargues. Para que el resultado se acerque a tu boleta, cargá la base imponible que informa ARBA para tu dominio, no un precio de venta ni un valor estimado a ojo. Sirve para autos modelo 2017 a 2027 que liquida ARBA; para pick-ups afectadas a una actividad, vehículos municipalizados o motos, el resultado no es aplicable.",
          "Patente PBA es un sitio independiente: no es ARBA ni tiene relación con el organismo. La liquidación oficial, la boleta y el pago se hacen en arba.gov.ar.",
        ],
      },
    ],
    sources: [
      LEY_15762,
      {
        label: "Ley 13.010, Capítulo III (impuesto automotor transferido a municipios)",
        href: "https://www.gba.gob.ar/economia/direccion_provincial_de_coordinacion_municipal_y_programas_de_desarrollo/normativa_referida_los_municipios/ley_13010",
      },
      {
        label: "ARBA: consulta de dominios municipalizados",
        href: "https://consultas.arba.gov.ar/ConsultasGenerales/dominiosMunicipalizados.do",
      },
      {
        label: "ARBA: Resolución Normativa 6/2026 (10 cuotas mensuales en 2026)",
        href: "https://www.arba.gov.ar/archivos/Tramites/RN%206-2026.pdf",
      },
    ],
  },
  {
    slug: "valuacion-fiscal",
    title: "Valuación fiscal del auto en ARBA: qué es, cómo se fija y dónde verla",
    seoTitle: "Valuación fiscal ARBA 2027: dónde verla",
    description:
      "Qué es la valuación fiscal que usa ARBA para la patente, cómo se fija (valores ACARA × 0,95 en usados), dónde consultarla con el dominio y qué hacer si no coincide.",
    updated: UPDATED,
    published: "2026-12-04",
    intro:
      "La valuación fiscal es el valor que ARBA le asigna a tu vehículo para liquidar la patente, y no es el precio de mercado. Para los autos usados, la Ley Impositiva 2027 (Ley 15.762) manda tomar los valores de ACARA y aplicarles un coeficiente de 0,95: ese resultado es la base imponible sobre la que se calcula el impuesto. La forma más rápida de conocerla es entrar a arba.gov.ar con el dominio y descargar la boleta, sin clave y sin costo.",
    sections: [
      {
        heading: "Dónde consultar la valuación de tu auto",
        paragraphs: [
          "En la boleta del impuesto automotor. ARBA permite descargarla desde su web solo con el dominio (patente) y un código de validación, sin acreditar identidad. La boleta corresponde al vehículo y al período, y es la referencia más directa del valor que ARBA usó para liquidar. Con esa misma boleta, o con el código de pago electrónico, después podés pagar por home banking u otros medios.",
          "En la consulta de deuda de ARBA. También funciona con el dominio, no tiene costo y la puede hacer cualquier persona. Es útil si estás por comprar un usado y querés ver la situación del vehículo antes de firmar.",
          "Con una constancia oficial. Si necesitás el valor por escrito (por ejemplo, para un trámite judicial o una sucesión), ARBA tiene el trámite «Solicitud de Valuación Fiscal»: es presencial, con turno, sin costo, y se pide con una nota que indique marca, modelo, tipo y dominio. Solo aplica a modelos-año comprendidos en el impuesto que administra ARBA.",
        ],
      },
      {
        heading: "Cómo se fija la valuación fiscal",
        paragraphs: [
          "El Código Fiscal bonaerense (artículo 228) establece que, para los vehículos con valuación asignada, el valor surge de consultas a organismos oficiales o a fuentes de información del mercado automotor disponibles al momento de ordenar la emisión de la primera cuota del año. En la práctica, eso significa que la valuación queda fijada para todo el año: si el precio de tu modelo sube o baja en julio, la patente de ese año no cambia por eso.",
          "Para los usados, la Ley 15.762 (artículo 35) precisa la fuente: los valores de ACARA con un coeficiente de 0,95. El monto resultante es la base imponible. Por eso la base imponible de un usado es un 5% menor que el valor de referencia de ACARA para ese modelo.",
          "¿Y un 0 km? Si el vehículo no tiene valuación asignada cuando nace la obligación, el mismo artículo 228 dice que durante ese primer año tributa sobre el valor de la primera factura de venta de la concesionaria o la fábrica, que los Registros Seccionales le informan a ARBA. Desde el año siguiente pasa a la valuación general. Y algunos grupos (camiones, acoplados, casillas rodantes sin valuación, entre otros) no usan valuación: pagan montos fijos por modelo-año y peso que publica la ley.",
        ],
      },
      {
        heading: "Valuación fiscal, base imponible y precio de mercado",
        paragraphs: [
          "Son tres cosas distintas. El precio de mercado es lo que se paga en una compraventa y puede variar mucho según el estado, los kilómetros o la zona. La valuación fiscal es el valor de referencia que toma ARBA. La base imponible es el número sobre el que se aplica la escala progresiva de cinco tramos.",
          "Si cargás en la calculadora el precio de una publicación de venta, el resultado va a estar mal. Usá la base imponible que informa ARBA para tu dominio.",
          "Otras tablas oficiales, como las que usa ARCA para impuestos nacionales o las de los registros del automotor, se usan para otros fines y pueden no coincidir con la de ARBA. Para la patente bonaerense vale la de ARBA.",
        ],
      },
      {
        heading: "Por qué la valuación cambia de un año a otro",
        paragraphs: [
          "Cada año ARBA toma valores actualizados del mercado. Un auto 2022 no tiene la misma valuación en 2026 que en 2027, y esa diferencia puede cambiarlo de tramo. Como la escala es continua, cambiar de tramo no produce un salto brusco, pero sí cambia la alícuota que se aplica sobre el excedente.",
          "La Ley Impositiva 2027 ya está vigente: la Ley 15.762 se sancionó el 17 de diciembre de 2026 y se publicó en el Boletín Oficial bonaerense el 30 de diciembre de 2026. Mantiene la regla de ACARA × 0,95 para los usados y la misma escala de cinco tramos. Al presentar el proyecto (18/11/2026), ARBA había informado que el 88,6% de los vehículos pagaría nominalmente menos en 2027, por la evolución del valor de los vehículos. Aun así, la valuación 2027 de cada vehículo se conoce recién en su boleta: ARBA no publica un listado masivo de valuaciones, así que consultala con el dominio cuando esté emitida la primera cuota del año.",
        ],
      },
      {
        heading: "Si el valor no coincide con tu auto",
        paragraphs: [
          "Primero revisá que la marca, el modelo, la versión y el año que figuran en ARBA sean los de tu vehículo. Un error de versión puede mover mucho la valuación. Si encontrás una diferencia, el reclamo se hace ante ARBA por sus canales de atención; este sitio no puede modificar ni certificar valores.",
          "Si tu auto es modelo 1990 a 2016, en 2027 la patente es municipal: el valor y la boleta los maneja el municipio de radicación, no ARBA. Para transferir, regularizar o discutir una liquidación, siempre vas a necesitar el valor oficial; un estimado no alcanza.",
          "Patente PBA es un sitio independiente y no es ARBA. Las consultas y trámites oficiales se hacen en arba.gov.ar.",
        ],
      },
    ],
    sources: [
      {
        label: "ARBA: Solicitud de Valuación Fiscal (guía de trámites)",
        href: "https://www.arba.gov.ar/GuiaTramites/TramiteSeleccionado.asp?tramite=294",
      },
      {
        label: "ARBA: Descarga de boleta de pago del impuesto automotor",
        href: "https://www.arba.gov.ar/GuiaTramites/TramiteSeleccionado.asp?tramite=290",
      },
      {
        label: "ARBA: Consulta de deuda automotor",
        href: "https://www.arba.gov.ar/GuiaTramites/TramiteSeleccionado.asp?tramite=267",
      },
      {
        label: "Código Fiscal de la Provincia de Buenos Aires, Ley 10.397 (artículo 228)",
        href: "https://www.arba.gov.ar/Intranet/Legislacion/Codigo/CodigoFiscal.pdf",
      },
      LEY_15762,
      {
        label: "ARBA: presentación de la Ley Impositiva 2027 (18/11/2026)",
        href: "https://web.arba.gov.ar/noticias/la-provincia-profundiza-la-progresividad-tributaria-y-bajara-la-patente-para-nueve-de-cada",
      },
    ],
  },
  {
    slug: "como-pagar",
    title: "Cómo pagar la patente de ARBA: boleta, pago online y débito automático",
    seoTitle: "Cómo pagar la patente ARBA 2027 paso a paso",
    description:
      "Pagá la patente ARBA con solo el dominio: descargá la boleta o el código de pago electrónico y pagá online, por home banking, Cuenta DNI o débito automático.",
    updated: UPDATED,
    published: "2026-12-04",
    intro:
      "Para pagar la patente de ARBA solo necesitás el dominio del vehículo. En arba.gov.ar descargás la boleta o generás un código de pago electrónico, sin clave y sin costo. Con eso podés pagar con tarjeta de crédito desde la web de ARBA, por home banking o cajero de las redes Link o Banelco, con la app Cuenta DNI del Banco Provincia o con la boleta en los puntos de cobro habilitados. Si preferís olvidarte, podés adherir la patente al débito automático.",
    sections: [
      {
        heading: "Paso a paso para pagar online",
        paragraphs: [
          "Paso 1: entrá a la web de ARBA y buscá el trámite «Descarga de Boleta de Pago», o la opción Pagar, y elegí Impuesto Automotor.",
          "Paso 2: ingresá el dominio (patente) sin espacios y el código de validación que muestra la pantalla. No hace falta CUIT ni clave.",
          "Paso 3: elegí las cuotas a pagar e imprimí la boleta o pedí el código de pago electrónico. Con la boleta pagás en un punto de cobro; con el código, desde tu banco.",
          "Paso 4: pagá y guardá el comprobante. Es tu respaldo si después el pago no aparece acreditado.",
        ],
      },
      {
        heading: "Medios de pago disponibles",
        paragraphs: [
          "Tarjeta de crédito desde la web de ARBA: al generar el pago podés elegir esa opción y abonar sin salir del sitio oficial.",
          "Home banking o cajero automático con código de pago electrónico: ARBA genera un código que das de alta en tu banco, dentro de los impuestos provinciales, en la red Link o en Banelco (Pago Mis Cuentas). El nombre del servicio puede variar según la red, así que buscá el de ARBA Automotor.",
          "Cuenta DNI: la billetera del Banco Provincia permite pagar las cuotas y las deudas del impuesto automotor, y si estás adherido a la boleta electrónica también podés pagar escaneando el código QR.",
          "Boleta impresa: con la boleta descargada podés pagar en las entidades y puntos de cobro habilitados, como las sucursales del Banco Provincia y Provincia NET Pagos.",
        ],
      },
      {
        heading: "Débito automático: cómo adherirte y cuánto tarda",
        paragraphs: [
          "Para debitar la patente de una cuenta bancaria, la adhesión se hace en el portal de Autogestión de ARBA con CUIT y Clave de Identificación Tributaria (CIT), y antes tenés que tener registrado el CBU. El trámite no tiene costo y el sistema te indica desde qué cuota empieza el débito.",
          "Si querés debitarla de una tarjeta de crédito, la adhesión no se hace en ARBA: se pide a la tarjeta o al banco emisor. Si tenés las dos adhesiones, ARBA prioriza el débito en cuenta bancaria.",
          "Tené en cuenta que el alta o la baja demoran entre 40 y 60 días. Mientras tanto, pagá la cuota por otro medio. Y si un mes querés pagar de otra forma, pedí el stop debit en tu banco o tarjeta para no pagar dos veces.",
          "En 2026 el débito automático no daba un descuento extra, pero tampoco lo quitaba: la bonificación del 10% por buen cumplimiento regía para cualquier medio de pago, incluido el débito. Para 2027, los descuentos dependen de la resolución que dicte el Ministerio de Economía, que al 1 de enero todavía no se publicó (a verificar).",
        ],
      },
      {
        heading: "Antes de pagar, revisá esto",
        paragraphs: [
          "Que el dominio y la cuota sean los correctos. Pagar una cuota vieja no cancela la actual, y si pagás después del vencimiento corren intereses del 3% mensual. Es la tasa de la Resolución Normativa ARBA 33/2025 (publicada en el Boletín Oficial el 23/12/2025), vigente desde el 01/01/2026, y sigue vigente en 2027 según la tabla de tasas de interés de ARBA (consulta del 01/01/2027). El calendario de vencimientos 2027 todavía no está publicado; en nuestra guía de fechas dejamos como referencia el de 2026 y lo actualizamos cuando ARBA publique el nuevo.",
          "Que no tengas deuda de años anteriores. En 2026, si la tenías, perdías los descuentos del año: el 15% del pago anual y el 10% por cuota exigían no registrar deudas exigibles sobre el vehículo. Las condiciones de 2027 se confirman cuando se publiquen las bonificaciones del año.",
          "Quién te cobra la patente. Si tu auto es modelo 1990 a 2016, en 2027 la patente es municipal y se paga en el municipio de radicación, no en ARBA. Lo mismo pasa con las motocicletas, que no están en las escalas del impuesto provincial.",
        ],
      },
      {
        heading: "Si tenés deuda o un plan de pagos",
        paragraphs: [
          "La consulta de deuda de ARBA funciona con el dominio, no tiene costo y no requiere acreditar nada. Ahí ves qué cuotas figuran impagas.",
          "Desde la misma descarga de boleta podés emitir las cuotas de un plan de pagos del impuesto automotor. Las condiciones de los planes vigentes se publican en arba.gov.ar; revisalas antes de adherirte, porque un plan puede caducar si dejás de pagar sus cuotas.",
        ],
      },
      {
        heading: "Si el pago no aparece acreditado",
        paragraphs: [
          "Esperá el plazo de acreditación del medio que usaste y volvé a hacer la consulta de deuda. Si sigue sin figurar, ARBA indica iniciar el reclamo desde su Centro de Ayuda, en Reclamos y Quejas, opción Pagos e «Inconvenientes al intentar pagar». Tené a mano el comprobante.",
          "Patente PBA es un sitio independiente: no es ARBA, no cobra ni procesa pagos. Solo estimamos el impuesto y explicamos el trámite. El pago se hace en arba.gov.ar o en los canales habilitados por ARBA.",
        ],
      },
    ],
    sources: [
      {
        label: "ARBA: Descarga de boleta de pago del impuesto automotor",
        href: "https://www.arba.gov.ar/GuiaTramites/TramiteSeleccionado.asp?tramite=290",
      },
      {
        label: "ARBA: Instructivo de pago electrónico (Link, Banelco)",
        href: "https://www.arba.gov.ar/archivos/Publicaciones/Instructivo%20Pago%20Electronico.pdf",
      },
      {
        label: "ARBA: Alta y baja del débito automático en cuenta bancaria",
        href: "https://www.arba.gov.ar/GuiaTramites/TramiteSeleccionado.asp?categ=33&tramite=849",
      },
      {
        label: "ARBA: Consulta de deuda automotor",
        href: "https://www.arba.gov.ar/GuiaTramites/TramiteSeleccionado.asp?tramite=267",
      },
      {
        label: "Banco Provincia: pago de impuestos de ARBA con Cuenta DNI",
        href: "https://www.bancoprovincia.com.ar/Noticias/MasNoticias/cuenta-dni-ahora-permite-pagar-mas-impuestos-de-arba-y-afip-1208",
      },
      {
        label: "Resolución 39/2026 del Ministerio de Economía (bonificaciones 2026)",
        href: "https://www.arba.gov.ar/archivos/Tramites/Resolucion%2039-2026.pdf",
      },
      {
        label: "ARBA: Tasas de interés vigentes (3% mensual desde el 01/01/2026; consulta del 01/01/2027)",
        href: "https://arba.gov.ar/archivos/Tramites/TasasDeInteres.html",
      },
    ],
  },
  {
    slug: "descuentos",
    title: "Descuentos de la patente ARBA 2027: qué se sabe y cómo funcionaron el 15% y el 10% en 2026",
    seoTitle: "Descuentos patente ARBA 2027: 15% anual y 10%",
    description:
      "Los descuentos 2027 de la patente ARBA todavía no se publicaron. En 2026 fueron 15% por pago anual y 10% por cuota en término. Qué dice la Ley 15.762 y qué falta.",
    updated: UPDATED,
    published: "2026-12-04",
    intro:
      "Al 1 de enero de 2027, los descuentos de la patente ARBA para este año todavía no están publicados. La Ley Impositiva 2027 (Ley 15.762, artículo 37) autoriza bonificaciones por pago anticipado y por buen cumplimiento que, en conjunto, no pueden ser menores al 10% ni mayores al 35% del impuesto, y deja los porcentajes y las condiciones en manos del Ministerio de Economía. Como referencia, en 2026 la patente tuvo dos descuentos: 15% si pagabas el impuesto anual completo hasta el vencimiento de la cuota 1 (10 de marzo de 2026), y 10% sobre cada cuota pagada en término, siempre que estuvieras al día. No se acumulaban. Los fijó la Resolución 39/2026 del Ministerio de Economía bonaerense y los reglamentó la Resolución Normativa 8/2026 de ARBA. Que se repitan en 2027 está a verificar.",
    sections: [
      {
        heading: "Descuento del 15% por pago anual en 2026",
        paragraphs: [
          "En 2026 se aplicaba si cancelabas el monto anual del impuesto hasta la fecha de vencimiento de la primera cuota, o antes. Esa fecha fue el 10 de marzo de 2026. Para 2027, la fecha del pago anual y el porcentaje dependen del calendario de ARBA y de la resolución de bonificaciones, todavía sin publicar.",
          "La condición en 2026 era no registrar deudas exigibles por los años no prescriptos sobre el vehículo. Regía para cualquier medio de pago, incluido el débito automático en cuenta bancaria o tarjeta de crédito.",
        ],
      },
      {
        heading: "Descuento del 10% por buen cumplimiento en 2026",
        paragraphs: [
          "En 2026 era un 10% del monto de cada cuota y exigía tres condiciones: no tener deudas exigibles de años no prescriptos sobre el vehículo, tener canceladas las cuotas vencidas de 2026 que indicaba ARBA y pagar la cuota en término.",
          "ARBA detalló qué cuotas tenían que estar pagas en cada caso: para las cuotas 1 y 2 no se exige ninguna previa; para la cuota 3, la 1; para la cuota 4, la 1 y la 2; y así sucesivamente, hasta la cuota 10, que exige tener pagas de la 1 a la 8. Es decir, para cada cuota tienen que estar canceladas todas las anteriores menos la inmediatamente previa.",
          "En la práctica, si te atrasabas con una cuota, perdías el 10% de esa cuota y, mientras no la regularizaras, también el de las siguientes que la exigían. Como el descuento también valía con débito automático, adherirte era una forma simple de no perderlo.",
        ],
      },
      {
        heading: "Cuánto se ahorra: un ejemplo",
        paragraphs: [
          "Tomemos un impuesto anual de $272.000, que es lo que da la escala 2027 (igual a la de 2026) para una base imponible de $20.000.000. Con el pago anual en término, el 15% de descuento de 2026 equivalía a $40.800 y se pagaban $231.200.",
          "En cuotas al día, el descuento de 2026 era del 10% de cada cuota: sobre ese mismo total, unos $27.200 en el año. Hay un matiz que sigue en 2027: las cuotas que todavía no vencieron se actualizan por inflación al emitirse (artículo 111 de la Ley 15.762), por lo que el total en cuotas suele terminar siendo mayor. Es otra razón por la que el pago anual, cuando se puede, sale más barato.",
        ],
      },
      {
        heading: "Qué no se acumula y qué no es un descuento",
        paragraphs: [
          "En 2026, el 15% por pago anual y el 10% por buen cumplimiento no eran acumulables entre sí (artículo 3 de la Resolución 39/2026). La Ley Impositiva 2027 (artículo 37) autoriza bonificaciones que, en conjunto, van del 10% al 35% del impuesto; dentro de ese margen, los porcentajes de cada año los define el Ministerio de Economía.",
          "Las exenciones no son descuentos. El Código Fiscal prevé, por ejemplo, la exención para vehículos de personas con discapacidad (artículo 243, inciso f), que se solicita ante ARBA con requisitos propios, como el certificado de discapacidad vigente. No se aplica sola: hay que tramitarla.",
          "Si tu vehículo es modelo 1990 a 2016, en 2027 la patente es municipal y los beneficios los define tu municipio. La Ley 13.010 prevé para esos vehículos una bonificación no inferior al 50% para quienes acrediten seguro y VTV al día, en la forma que fije cada comuna.",
        ],
      },
      {
        heading: "Preguntas frecuentes sobre los descuentos",
        paragraphs: [
          "¿El débito automático tiene un descuento extra? En 2026, no. La Resolución 39/2026 aclaraba que el 15% y el 10% regían para cualquier medio de pago, incluido el débito automático, pero no sumaba un porcentaje adicional por usarlo. Para 2027, a verificar.",
          "¿Va a haber descuento por pago anual en 2027? Todavía no se sabe: al 1 de enero de 2027 no se publicó la resolución del Ministerio de Economía con las bonificaciones del año. En 2026 fue del 15% y venció junto con la cuota 1, el 10 de marzo de 2026.",
          "¿Los descuentos de ARBA valen para un auto modelo 2012? No, porque los modelos 1990 a 2016 están municipalizados en 2027 y su patente la cobra el municipio. Los beneficios para esos vehículos los define cada comuna.",
          "¿Por qué mi boleta no muestra el descuento? Revisá si tenés deuda de años anteriores o cuotas impagas: en 2026 eran las condiciones más comunes que hacían perder la bonificación. Si estás al día y no figura, consultalo con ARBA.",
        ],
      },
      {
        heading: "Qué falta definir para 2027",
        paragraphs: [
          "Los descuentos se fijan año a año. La Ley 15.762 ya está publicada y fija el marco (bonificaciones de entre el 10% y el 35% en conjunto), pero los porcentajes concretos de 2027 dependen de la resolución del Ministerio de Economía, y el calendario de cuotas, de la resolución de ARBA. Al 1 de enero de 2027 ninguna de las dos estaba publicada. Cuando se publiquen, actualizamos esta guía.",
          "Patente PBA es un sitio independiente y no es ARBA. Los descuentos se aplican en la boleta oficial que emite ARBA en arba.gov.ar; nuestra calculadora muestra el impuesto sin bonificar para que compares.",
        ],
      },
    ],
    sources: [
      {
        label: "Resolución 39/2026 del Ministerio de Economía (bonificaciones 2026)",
        href: "https://www.arba.gov.ar/archivos/Tramites/Resolucion%2039-2026.pdf",
      },
      {
        label: "ARBA: Resolución Normativa 8/2026 (reglamentación del 10%)",
        href: "https://www.arba.gov.ar/archivos/Tramites/RN%208-2026.pdf",
      },
      {
        label: "ARBA: Calendario de vencimientos 2026 del impuesto automotor",
        href: "https://web.arba.gov.ar/vencimientos-automotor",
      },
      {
        label: "ARBA: Exención para personas con discapacidad",
        href: "https://www.arba.gov.ar/GuiaTramites/TramiteSeleccionado.asp?categ=37&tramite=249",
      },
      LEY_15762,
    ],
  },
  {
    slug: "patente-motos",
    title: "Patente de motos en la Provincia de Buenos Aires: quién la cobra y dónde consultarla",
    seoTitle: "Patente de motos en Provincia de Buenos Aires",
    description:
      "Las motos no están en las escalas del impuesto automotor de ARBA 2027: su patente la fija y cobra cada municipio. Cómo saber cuánto pagás, dónde y qué revisar.",
    updated: UPDATED,
    published: "2026-12-04",
    intro:
      "Las motos radicadas en la Provincia de Buenos Aires no pagan la patente de ARBA con la escala de los autos: la Ley Impositiva 2027 (Ley 15.762), igual que la de 2026, no incluye a las motocicletas entre las categorías del impuesto provincial a los automotores. Lo que pagan, cuando corresponde, es una patente o derecho municipal de rodados que fija cada municipio en su ordenanza. Por eso el monto, el vencimiento y las exenciones dependen del partido donde está radicada la moto, y la consulta se hace ahí.",
    sections: [
      {
        heading: "Qué dice la ley provincial",
        paragraphs: [
          "El artículo 33 de la Ley 15.762 fija las escalas del impuesto a los automotores para 2027 en seis grupos: automóviles, rurales, autoambulancias y autos fúnebres; camiones, camionetas, pick-ups, jeeps y furgones; acoplados, casillas rodantes sin propulsión y trailers; transporte colectivo de pasajeros; casillas rodantes con propulsión propia; y microcoupés, vehículos rearmados y similares. Ninguno corresponde a motos.",
          "El artículo 34, que en 2027 transfiere a los municipios los modelos 1990 a 2016, tampoco menciona a las motos. Por eso no es correcto aplicarle a una moto la escala de cinco tramos (1% a 4,5%) de los autos.",
        ],
      },
      {
        heading: "Entonces, ¿quién cobra la patente de una moto?",
        paragraphs: [
          "Los municipios. La Ley Orgánica de las Municipalidades (Decreto-Ley 6769/58, artículo 226, inciso 10) incluye entre los recursos municipales las patentes de vehículos automotores y, en general, de todo vehículo de tracción mecánica. Con esa base, cada partido regula en su ordenanza fiscal e impositiva quién paga, sobre qué base, cuánto y cuándo.",
          "Un ejemplo es Bahía Blanca: su ordenanza fiscal cobra la patente de rodados a los vehículos radicados en el partido que no están comprendidos en el impuesto provincial a los automotores, como las motos. Paga el titular inscripto en el Registro de la Propiedad del Automotor, que debe inscribirse en la Dirección de Tránsito municipal dentro de los 30 días de la registración, y los vehículos nuevos inscriptos después del 30 de junio pagan el 50% del año.",
          "Otro ejemplo es Patagones: su Ordenanza Tarifaria 2026 fija para motocicletas, motonetas, ciclomotores y similares con valuación fiscal del Registro Nacional de la Propiedad del Automotor un derecho anual del 2% sobre esa valuación. Son solo ejemplos: otro municipio puede usar otra base, otro porcentaje o montos fijos, y tener su propio calendario.",
        ],
      },
      {
        heading: "Cómo saber cuánto pagás y dónde",
        paragraphs: [
          "Paso 1: confirmá en qué partido está radicada la moto. Figura en el título y en la cédula, y es la radicación la que define qué municipio te cobra.",
          "Paso 2: entrá a la web de ese municipio y buscá la sección de tasas, rodados, motovehículos o automotores. Varios municipios permiten consultar la deuda y descargar la boleta con el dominio.",
          "Paso 3: si no hay consulta en línea, preguntá en la oficina de rentas o de tránsito del municipio. Llevá el dominio y la documentación de la moto.",
          "Si consultás tu moto en ARBA y no aparece deuda, no lo tomes como que no debés nada: la deuda de la patente de una moto, si existe, la registra el municipio.",
        ],
      },
      {
        heading: "Por qué la calculadora de este sitio no sirve para motos",
        paragraphs: [
          "Nuestra calculadora aplica la escala del artículo 33 A) de la Ley 15.762, pensada para automóviles. Como esa escala no rige para las motos, un resultado calculado para una moto no refleja lo que vas a pagar. Para conocer el monto real, consultá la ordenanza o la boleta de tu municipio.",
        ],
      },
      {
        heading: "Preguntas frecuentes sobre la patente de motos",
        paragraphs: [
          "¿La patente de la moto se paga en ARBA? No. La Ley Impositiva 2027 no incluye a las motos en las escalas del impuesto provincial; la patente, cuando corresponde, la cobra el municipio de radicación.",
          "¿Cuánto se paga por una moto? Depende de cada municipio. Algunos aplican un porcentaje sobre la valuación del Registro del Automotor y otros fijan importes por tipo, cilindrada o modelo-año. El dato está en la ordenanza tarifaria vigente de tu partido.",
          "¿Las motos tienen el descuento del 15% de ARBA? No, porque esos descuentos son del impuesto provincial. Algunos municipios tienen sus propias bonificaciones: Patagones, por ejemplo, descuenta un 5% a quienes adhieren a la boleta electrónica de su oficina virtual. Consultá las del tuyo.",
          "¿Y si la moto está radicada en la Ciudad de Buenos Aires o en otra provincia? Rige la normativa de esa jurisdicción, no la bonaerense. Esta guía aplica solo a motos radicadas en la Provincia de Buenos Aires.",
        ],
      },
      {
        heading: "Si comprás o vendés una moto",
        paragraphs: [
          "Antes de cerrar la operación, consultá la deuda de patente en el municipio de radicación y pedí los comprobantes de pago. La transferencia se tramita en el Registro Seccional de la Propiedad del Automotor que corresponda.",
          "Si con la compra la moto cambia de partido, avisá al municipio de origen y al nuevo, porque cada uno lleva su propio padrón. En Bahía Blanca, por ejemplo, la ordenanza obliga a comunicar la baja por cambio de radicación.",
          "Patente PBA es un sitio independiente: no es ARBA ni un municipio. Esta guía resume la normativa vigente para orientarte; el dato oficial de tu moto lo tiene tu municipio, y el de los autos, ARBA en arba.gov.ar.",
        ],
      },
    ],
    sources: [
      LEY_15762,
      {
        label: "Decreto-Ley 6769/58, Ley Orgánica de las Municipalidades (art. 226)",
        href: "https://normas.gba.gob.ar/documentos/OVG48SW0.html",
      },
      {
        label: "Municipio de Bahía Blanca: motovehículos, patente de rodados",
        href: "https://www.bahia.gob.ar/transitoytransporte/motovehiculos/",
      },
      {
        label: "Municipalidad de Patagones: Ordenanza Tarifaria 2026 (SIBOM)",
        href: "https://sibom.slyt.gba.gov.ar/bulletins/14357/contents/2341461/download_annex?annex_id=60239",
      },
      {
        label: "ARBA: Consulta de deuda automotor",
        href: "https://www.arba.gov.ar/GuiaTramites/TramiteSeleccionado.asp?tramite=267",
      },
    ],
  },
  {
    slug: "vencimientos",
    title: "Vencimientos de la patente ARBA 2027: calendario de cuotas y qué pasa si no pagás",
    seoTitle: "Vencimientos patente ARBA 2027: calendario de cuotas",
    description:
      "El calendario 2027 de la patente ARBA aún no se publicó. Calendario 2026 como referencia e interés por mora vigente en 2027: 3% mensual (RN ARBA 33/2025).",
    updated: UPDATED,
    published: "2026-12-04",
    intro:
      "Al 1 de enero de 2027, ARBA todavía no publicó el calendario de vencimientos de la patente de este año: su web sigue mostrando el de 2026. Cuando presentó el proyecto de Ley Impositiva 2027 (18/11/2026), ARBA anticipó que el impuesto se seguiría pagando en diez cuotas a partir de marzo, pero las fechas concretas las fija una resolución de ARBA que aún no salió. Como referencia, abajo está el calendario 2026: ese año la patente se pagó en 10 cuotas mensuales, de marzo a diciembre, o en un pago anual, según la Resolución Normativa ARBA 6/2026.",
    sections: [
      {
        heading: "Calendario 2026 de la patente ARBA (referencia)",
        paragraphs: [
          "Cuota 1 y pago anual: martes 10 de marzo. Cuota 2: jueves 9 de abril. Cuota 3: jueves 7 de mayo. Cuota 4: martes 9 de junio. Cuota 5: miércoles 8 de julio.",
          "Cuota 6: martes 11 de agosto. Cuota 7: jueves 10 de septiembre. Cuota 8: viernes 9 de octubre. Cuota 9: jueves 12 de noviembre (prorrogada). Cuota 10: jueves 10 de diciembre.",
          "Esas fechas eran para vehículos automotores que liquidaba ARBA en 2026, es decir, modelos 2016 a 2026. En 2027, la Ley 15.762 pasa a los municipios los modelos 1990 a 2016, así que ARBA liquida los modelos 2017 a 2027. Si tu auto es modelo 1990 a 2016, la patente es municipal y el calendario lo fija tu municipio. Las motocicletas también pagan, cuando corresponde, en el municipio.",
        ],
      },
      {
        heading: "Por qué no vence siempre el mismo día",
        paragraphs: [
          "Los vencimientos se mueven entre el 7 y el 12 de cada mes según los días hábiles. Un recordatorio fijo el día 10 llega tarde en abril, mayo, junio, julio y octubre.",
          "Además, ARBA puede correr una fecha por razones operativas o por feriados. Pasó con la cuota 9 de 2026: los feriados del 9 y el 11 de noviembre llevaron el vencimiento del 10 al 12. Antes de pagar, confirmá la fecha impresa en la boleta o en el calendario oficial.",
        ],
      },
      {
        heading: "Qué pasa si pagás tarde",
        paragraphs: [
          "Corren intereses resarcitorios del 3% mensual, no acumulativo, desde el vencimiento hasta el día de pago. Es la tasa vigente desde el 1 de enero de 2026 (Resolución Normativa ARBA 33/2025, dictada el 20/12/2025 y publicada en el Boletín Oficial N° 30.145 el 23/12/2025, que reglamenta el artículo 96 del Código Fiscal). Sigue vigente en 2027: la tabla de tasas de interés de ARBA, consultada el 01/01/2027, la indica para el período desde el 01/01/2026 hasta la actualidad, y la Ley Impositiva 2027 (Ley 15.762) no la modifica. Por ejemplo, sobre una cuota de $27.200, dos meses de atraso suman alrededor de $1.632 de interés.",
          "Además, en 2026 pagar tarde hacía perder el 10% de bonificación por buen cumplimiento de esa cuota. Y como para cada cuota ARBA exigía tener pagas las anteriores (salvo la inmediatamente previa), el atraso también hacía perder el descuento de las cuotas siguientes hasta regularizar. Si esa regla se mantiene en 2027 depende de las bonificaciones del año, todavía sin publicar.",
          "Si la deuda pasa a cobro judicial (apremio), la tasa sube al 4,5% mensual desde que se presenta la demanda, y se suman los costos de ese proceso. Esa tasa también la fija la Resolución Normativa ARBA 33/2025 y sigue vigente en 2027. Si ya recibiste una intimación o una demanda, consultá a un profesional o a ARBA por los canales que figuren en la notificación. Esta guía no es asesoramiento jurídico.",
        ],
      },
      {
        heading: "Las cuotas que no vencieron se actualizan",
        paragraphs: [
          "El artículo 111 de la Ley 15.762 dispone que, al emitirse cada cuota, el importe de las cuotas no vencidas e impagas se actualice con un coeficiente basado en la variación del índice de precios al consumidor del Gran Buenos Aires del INDEC. Por eso las cuotas pueden cambiar a lo largo del año. ARBA publica las fechas de emisión y el coeficiente en su web, y puede bonificar total o parcialmente ese incremento.",
          "Pagar el año completo al principio evita esas actualizaciones, y además en 2026 tuvo un 15% de descuento. Si ese descuento se repite en 2027 está a verificar. Lo explicamos en la guía de descuentos y beneficios del pago anual.",
        ],
      },
      {
        heading: "Si ya tenés cuotas vencidas",
        paragraphs: [
          "Consultá la deuda con el dominio en la web de ARBA: es gratis y no requiere clave. Desde la descarga de boleta podés generar el pago de las cuotas vencidas, que se liquidan con sus intereses, o las cuotas de un plan de pagos si ya tenés uno, y pagarlas por home banking con el código de pago electrónico.",
          "Pagar la cuota más reciente no cancela las anteriores. Si la deuda es grande, revisá los planes de regularización vigentes en arba.gov.ar antes de decidir, y tené presente que un plan puede caducar si dejás de pagarlo.",
        ],
      },
      {
        heading: "Qué falta publicar para 2027",
        paragraphs: [
          "La Ley Impositiva 2027 (Ley 15.762) se sancionó el 17 de diciembre de 2026 y se publicó en el Boletín Oficial bonaerense el 30 de diciembre de 2026. Mantiene la escala de cinco tramos, con alícuotas del 1% al 4,5% y los mismos montos de 2026, para los modelos-año 2017 a 2027. Al presentar el proyecto, ARBA había anticipado diez cuotas a partir de marzo y que el 88,6% de los vehículos pagaría nominalmente menos que en 2026.",
          "Lo que falta son las resoluciones: el calendario de vencimientos 2027 lo fija ARBA y los descuentos del año, el Ministerio de Economía. Al 1 de enero de 2027 ninguna de las dos estaba publicada, así que cualquier fecha concreta para este año sería una suposición. Vamos a actualizar esta guía apenas se publiquen.",
          "Patente PBA es un sitio independiente: no es ARBA. Las fechas oficiales y el pago están en arba.gov.ar.",
        ],
      },
    ],
    sources: [
      {
        label: "ARBA: Vencimientos del impuesto automotor (calendario 2026, consultado el 01/01/2027)",
        href: "https://web.arba.gov.ar/vencimientos-automotor",
      },
      {
        label: "ARBA: Resolución Normativa 6/2026 (calendario fiscal 2026)",
        href: "https://www.arba.gov.ar/archivos/Tramites/RN%206-2026.pdf",
      },
      {
        label: "ARBA: Resolución Normativa 21/2026 (prórroga de la cuota 9)",
        href: "https://www.arba.gov.ar/Intranet/Legislacion/Normas/Resoluciones/2026/Res021-26.pdf",
      },
      {
        label: "ARBA: Tasas de interés vigentes (3% mensual desde el 01/01/2026; consulta del 01/01/2027)",
        href: "https://arba.gov.ar/archivos/Tramites/TasasDeInteres.html",
      },
      {
        label: "ARBA: Resolución Normativa 33/2025 (interés del 3% mensual), Boletín Oficial del 23/12/2025",
        href: "https://www.arba.gov.ar/Intranet/Legislacion/Normas/Resoluciones/2025/Res033-25.pdf",
      },
      {
        label: "ARBA: presentación de la Ley Impositiva 2027 (18/11/2026)",
        href: "https://web.arba.gov.ar/noticias/la-provincia-profundiza-la-progresividad-tributaria-y-bajara-la-patente-para-nueve-de-cada",
      },
      LEY_15762,
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}

const guideTopics: Record<string, string[]> = {
  "como-se-calcula": ["calculo", "tramos", "valuacion", "cuotas", "descuentos", "municipio"],
  "valuacion-fiscal": ["valuacion", "boleta", "dnrpa", "calculo"],
  "como-pagar": ["pago", "canales", "deuda", "transferencia"],
  descuentos: ["descuentos", "cuotas", "pago", "cumplimiento", "calculo"],
  "patente-motos": ["motos", "municipio", "radicacion", "transferencia"],
  vencimientos: ["vencimientos", "deuda", "pago", "cuotas", "descuentos", "intereses"],
};

const preferredRelated: Record<string, string[]> = {
  "como-se-calcula": ["valuacion-fiscal", "descuentos", "patente-motos"],
  "valuacion-fiscal": ["como-se-calcula", "descuentos", "como-pagar"],
  "como-pagar": ["vencimientos", "descuentos", "como-se-calcula"],
  descuentos: ["como-se-calcula", "vencimientos", "como-pagar"],
  "patente-motos": ["como-se-calcula", "vencimientos", "como-pagar"],
  vencimientos: ["como-pagar", "descuentos", "como-se-calcula"],
};

function topicScore(fromSlug: string, toSlug: string): number {
  const from = new Set(guideTopics[fromSlug] ?? []);
  const to = guideTopics[toSlug] ?? [];
  return to.filter((topic) => from.has(topic)).length;
}

export function getRelatedGuides(slug: string, limit = 3): Guide[] {
  const current = getGuide(slug);
  if (!current) return [];

  const picked = new Set<string>([slug]);
  const related: Guide[] = [];

  for (const nextSlug of preferredRelated[slug] ?? []) {
    const guide = getGuide(nextSlug);
    if (!guide || picked.has(nextSlug)) continue;
    related.push(guide);
    picked.add(nextSlug);
    if (related.length >= limit) return related;
  }

  const scored = guides
    .filter((guide) => !picked.has(guide.slug))
    .map((guide) => ({
      guide,
      score: topicScore(slug, guide.slug),
    }))
    .sort((a, b) => b.score - a.score);

  for (const item of scored) {
    related.push(item.guide);
    if (related.length >= limit) break;
  }

  return related;
}
