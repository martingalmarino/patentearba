import type { VehicleImage } from "@/lib/vehicles";

function sourceLabel(url: string): string {
  try {
    const host = new URL(url).hostname;
    if (host.endsWith("wikimedia.org")) return "Wikimedia Commons";
    return host.replace(/^www\./, "");
  } catch {
    return "Fuente";
  }
}

/** Atribución visible de la foto: autor, licencia, origen y si fue adaptada. */
export function ImageCredit({
  image,
  className = "",
  withDisclaimer = false,
}: {
  image: VehicleImage;
  className?: string;
  withDisclaimer?: boolean;
}) {
  const linkClass = "underline decoration-line underline-offset-2 hover:text-accent";
  return (
    <p className={`text-xs leading-relaxed text-muted ${className}`}>
      Foto: {image.credit} ·{" "}
      {image.licenseUrl ? (
        <a
          href={image.licenseUrl}
          target="_blank"
          rel="noopener noreferrer license"
          className={linkClass}
        >
          {image.license}
        </a>
      ) : (
        image.license
      )}{" "}
      ·{" "}
      <a
        href={image.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        {sourceLabel(image.sourceUrl)}
      </a>
      {image.modified ? " · Recortada y comprimida." : "."}
      {withDisclaimer
        ? " Foto ilustrativa: puede no coincidir con la versión o el año exactos."
        : null}
    </p>
  );
}
