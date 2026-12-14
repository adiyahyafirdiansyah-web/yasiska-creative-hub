import type { WorkAssetFormat } from "../../types";

type ArtworkFrameProps = {
  alt: string;
  fit?: "contain" | "cover";
  src: string;
  variant?: "thumbnail" | "feature" | "process";
};

export function ArtworkFrame({
  alt,
  fit = "contain",
  src,
  variant = "thumbnail",
}: ArtworkFrameProps) {
  return (
    <figure className={`artwork-frame artwork-frame--${variant}`}>
      <img
        alt={alt}
        className={`artwork-frame__image artwork-frame__image--${fit}`}
        loading={variant === "feature" ? "eager" : "lazy"}
        src={src}
      />
    </figure>
  );
}

const fallbackFormatLabels: Record<WorkAssetFormat, string> = {
  image: "Image",
  video: "Video",
  audio: "Audio",
  document: "Document",
  text: "Text",
  link: "Link",
};

const fallbackFormatMarks: Record<WorkAssetFormat, string> = {
  image: "IMAGE",
  video: "PLAY",
  audio: "AUDIO",
  document: "DOC",
  text: "TEXT",
  link: "LINK",
};

type ArtworkFallbackProps = {
  format: WorkAssetFormat;
  title?: string;
  variant?: "thumbnail" | "feature" | "process";
};

export function ArtworkFallback({
  format,
  title,
  variant = "thumbnail",
}: ArtworkFallbackProps) {
  return (
    <figure className={`artwork-frame artwork-frame--${variant}`}>
      <figcaption className="grid min-h-40 w-full place-content-center gap-3 rounded-field border border-border bg-white p-5 text-center sm:min-h-44">
        <span
          aria-hidden="true"
          className="mx-auto grid size-14 place-items-center rounded-full border border-orange-deep/20 bg-orange-light/30 px-2 text-[0.65rem] font-bold tracking-wide text-ink"
        >
          {fallbackFormatMarks[format]}
        </span>
        <span className="grid gap-1">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
            {fallbackFormatLabels[format]}
          </span>
          {title && (
            <span className="break-words font-editorial text-lg text-ink">
              {title}
            </span>
          )}
        </span>
      </figcaption>
    </figure>
  );
}
