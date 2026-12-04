import { CheckCircle, MinusCircle } from "@phosphor-icons/react/dist/ssr";
import type { VehicleExtended } from "@/lib/vehicle-extended";

function Section({
  title,
  children,
  id,
}: {
  title: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section className="mt-12" id={id}>
      <h2 className="heading">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function BulletList({ items, tone }: { items: string[]; tone: "pro" | "con" | "plain" }) {
  const Icon = tone === "con" ? MinusCircle : CheckCircle;
  return (
    <ul className="grid gap-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
          {tone === "plain" ? (
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
          ) : (
            <Icon
              size={18}
              weight="fill"
              className={`mt-0.5 shrink-0 ${tone === "con" ? "text-muted" : "text-accent"}`}
              aria-hidden
            />
          )}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const hasItems = (value?: unknown[]) => Array.isArray(value) && value.length > 0;

/**
 * Secciones de "datos ampliados". Cada bloque solo se renderiza si trae datos,
 * así una ficha sin datos ampliados queda igual que hoy.
 * `isSample` marca la maqueta con datos de ejemplo (nunca en producción).
 */
export function ExtendedSections({
  data,
  isSample,
}: {
  data: VehicleExtended;
  isSample: boolean;
}) {
  return (
    <div>
      {isSample ? (
        <p className="mt-12 rounded-[8px] border border-dashed border-accent bg-accent-soft px-4 py-3 text-sm text-ink-soft">
          <strong className="text-accent">Maqueta:</strong> las secciones siguientes
          muestran datos de ejemplo para validar el diseño. No son datos reales y no
          aparecen en producción.
        </p>
      ) : null}

      {hasItems(data.overview) ? (
        <Section title="Qué tenés que saber de este modelo">
          <div className="max-w-[68ch] space-y-4 leading-relaxed text-ink-soft">
            {data.overview!.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {hasItems(data.highlights) ? (
            <div className="mt-6 rounded-[8px] border border-line bg-accent-soft p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                Puntos clave
              </p>
              <div className="mt-3">
                <BulletList items={data.highlights!} tone="plain" />
              </div>
            </div>
          ) : null}
        </Section>
      ) : null}

      {hasItems(data.versions) ? (
        <Section title="Versiones">
          <div className="overflow-x-auto rounded-[8px] border border-line bg-card">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <thead className="border-b border-line bg-accent-soft text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Versión</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Motor</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Transmisión</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Tracción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.versions!.map((version) => (
                  <tr key={version.name}>
                    <th scope="row" className="px-4 py-3 align-top font-semibold text-ink">
                      {version.name}
                      {version.notes ? (
                        <span className="mt-1 block text-xs font-normal text-muted">
                          {version.notes}
                        </span>
                      ) : null}
                    </th>
                    <td className="px-4 py-3 align-top text-ink-soft">{version.engine ?? "—"}</td>
                    <td className="px-4 py-3 align-top text-ink-soft">{version.transmission ?? "—"}</td>
                    <td className="px-4 py-3 align-top text-ink-soft">{version.traction ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      ) : null}

      {hasItems(data.pros) || hasItems(data.cons) ? (
        <Section title="Puntos a favor y a tener en cuenta">
          <div className="grid gap-4 md:grid-cols-2">
            {hasItems(data.pros) ? (
              <div className="rounded-[8px] border border-line bg-card p-5">
                <h3 className="text-sm font-semibold text-ink">A favor</h3>
                <div className="mt-3">
                  <BulletList items={data.pros!} tone="pro" />
                </div>
              </div>
            ) : null}
            {hasItems(data.cons) ? (
              <div className="rounded-[8px] border border-line bg-card p-5">
                <h3 className="text-sm font-semibold text-ink">A tener en cuenta</h3>
                <div className="mt-3">
                  <BulletList items={data.cons!} tone="con" />
                </div>
              </div>
            ) : null}
          </div>
        </Section>
      ) : null}

      {hasItems(data.ownership) ? (
        <Section title="Costos de tenencia">
          <dl className="divide-y divide-line rounded-[8px] border border-line bg-card px-5">
            {data.ownership!.map((item) => (
              <div
                key={item.label}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3 text-sm"
              >
                <dt className="text-muted">{item.label}</dt>
                <dd className="text-right font-medium text-ink">
                  {item.value}
                  {item.note ? (
                    <span className="block text-xs font-normal text-muted">{item.note}</span>
                  ) : null}
                </dd>
              </div>
            ))}
          </dl>
        </Section>
      ) : null}

      {data.patente && (data.patente.intro || hasItems(data.patente.notes)) ? (
        <Section title="La patente de este modelo">
          {data.patente.intro ? (
            <p className="max-w-[68ch] leading-relaxed text-ink-soft">{data.patente.intro}</p>
          ) : null}
          {hasItems(data.patente.notes) ? (
            <div className="mt-4">
              <BulletList items={data.patente.notes!} tone="plain" />
            </div>
          ) : null}
        </Section>
      ) : null}
    </div>
  );
}

/** Preguntas frecuentes (acordeón nativo `<details>`, sin JS). Va después de la calculadora. */
export function FaqSection({ data }: { data: VehicleExtended }) {
  if (!hasItems(data.faqs)) return null;
  return (
    <Section title="Preguntas frecuentes" id="preguntas">
      <div className="divide-y divide-line rounded-[8px] border border-line bg-card">
        {data.faqs!.map((faq) => (
          <details key={faq.question} className="group px-5 py-4">
            <summary className="cursor-pointer list-none text-sm font-semibold text-ink marker:hidden [&::-webkit-details-marker]:hidden">
              <span className="flex items-start justify-between gap-4">
                {faq.question}
                <span
                  className="shrink-0 text-accent transition-transform group-open:rotate-45"
                  aria-hidden
                >
                  +
                </span>
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{faq.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
