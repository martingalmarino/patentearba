import { licenseLabel, type VehicleImage } from "@/lib/vehicles-v2";

function sourceLabel(url: string): string {
  try {
    const host = new URL(url).hostname;
    if (host.endsWith("wikimedia.org")) return "Wikimedia Commons";
    return host.replace(/^www\./, "");
  } catch {
    return "Fuente";
  }
}

/** Atribución visible de la foto: autor, licencia y página de origen. */
export function ImageCredit({
  image,
  className = "",
  withDisclaimer = false,
}: {
  image: VehicleImage;
  className?: string;
  withDisclaimer?: boolean;
}) {
  if (!image.url) return null;
  const linkClass = "underline decoration-line underline-offset-2 hover:text-accent";
  const sourceUrl = image.page_url ?? image.url;
  const label = licenseLabel(image.license);

  return (
    <p className={`text-xs leading-relaxed text-muted ${className}`}>
      Foto: {image.author ?? "Autor no indicado"} ·{" "}
      {image.license_url ? (
        <a
          href={image.license_url}
          target="_blank"
          rel="noopener noreferrer license"
          className={linkClass}
        >
          {label}
        </a>
      ) : (
        label
      )}{" "}
      ·{" "}
      <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
        {image.source_name ?? sourceLabel(sourceUrl)}
      </a>
      .
      {withDisclaimer
        ? image.represents_argentine_market_spec === false
          ? " Foto ilustrativa: no es la versión que se vende en la Argentina."
          : " Foto ilustrativa: puede no coincidir con la versión o el año exactos."
        : null}
    </p>
  );
}
