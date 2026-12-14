import { Link } from "react-router-dom";
import "./MosaicPreviewPage.css";

const variants = [
  {
    label: "A",
    name: "SUBTLE+",
    modifier: "ambient-mosaic--subtle-plus",
  },
  {
    label: "B",
    name: "BALANCED",
    modifier: "ambient-mosaic--balanced",
  },
  {
    label: "C",
    name: "EXPRESSIVE",
    modifier: "ambient-mosaic--expressive",
  },
] as const;

function HeroComposition({ idPrefix }: { idPrefix: string }) {
  const titleId = `${idPrefix}-hero-title`;
  const descriptionId = `${idPrefix}-hero-description`;

  return (
    <div className="relative mx-auto w-full max-w-[540px]">
      <svg
        aria-labelledby={`${titleId} ${descriptionId}`}
        className="h-auto w-full"
        role="img"
        viewBox="0 0 540 500"
      >
        <title id={titleId}>A study in grids and form</title>
        <desc id={descriptionId}>
          An abstract design sheet with a grid, typography, and warm orange
          geometric shapes.
        </desc>
        <defs>
          <pattern
            height="24"
            id={`${idPrefix}-composition-grid`}
            patternUnits="userSpaceOnUse"
            width="24"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="#EAE7E2"
              strokeWidth="1"
            />
          </pattern>
          <linearGradient
            id={`${idPrefix}-composition-glow`}
            x1="0"
            x2="1"
            y1="0"
            y2="1"
          >
            <stop offset="0" stopColor="#F4C39E" stopOpacity=".55" />
            <stop offset="1" stopColor="#F4C39E" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect fill="#F8F7F4" height="500" rx="8" width="540" />
        <circle
          cx="414"
          cy="106"
          fill={`url(#${idPrefix}-composition-glow)`}
          r="100"
        />
        <rect
          fill="#FFFFFF"
          height="424"
          rx="4"
          stroke="#EAE7E2"
          width="456"
          x="42"
          y="38"
        />
        <rect
          fill={`url(#${idPrefix}-composition-grid)`}
          height="348"
          width="380"
          x="80"
          y="76"
        />
        <path d="M80 302H268V424H80Z" fill="#292929" />
        <path d="M292 76H460V244H292Z" fill="#E99A61" />
        <circle cx="376" cy="328" fill="#F4C39E" r="84" />
        <path d="M292 292H460V424H292Z" fill="#F8F7F4" />
        <path d="M292 292H460V424H292Z" fill="none" stroke="#EAE7E2" />
        <text
          fill="#77736F"
          fontFamily="Manrope Variable, sans-serif"
          fontSize="10"
          fontWeight="700"
          letterSpacing="2"
          x="80"
          y="104"
        >
          PROCESS / 01
        </text>
        <text
          fill="#FFFFFF"
          fontFamily="Georgia, serif"
          fontSize="54"
          fontWeight="700"
          letterSpacing="-3"
          x="98"
          y="380"
        >
          IDEA
        </text>
        <text
          fill="#292929"
          fontFamily="Manrope Variable, sans-serif"
          fontSize="10"
          fontWeight="700"
          letterSpacing="2"
          x="310"
          y="324"
        >
          FORM / 02
        </text>
        <path
          d="M310 344H438M310 354H410M310 364H426"
          stroke="#77736F"
          strokeWidth="2"
        />
        <path d="M80 450H460" stroke="#EAE7E2" strokeWidth="1" />
        <text
          fill="#77736F"
          fontFamily="Manrope Variable, sans-serif"
          fontSize="9"
          fontWeight="600"
          letterSpacing="1.5"
          x="80"
          y="468"
        >
          A STUDY IN GRIDS, TYPE &amp; RELATIONSHIPS
        </text>
      </svg>
    </div>
  );
}

function MosaicVariant({
  variant,
}: {
  variant: (typeof variants)[number];
}) {
  return (
    <section
      className={`ambient-mosaic ${variant.modifier} mosaic-preview__hero`}
    >
      <div className="mosaic-preview__copy">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-ink">
          A creative space for DKV
        </p>
        <h2 className="mt-5 font-editorial text-display leading-tight text-ink">
          A space for ideas to take shape.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-7 text-ink sm:text-lg sm:leading-8">
          Ruang eksplorasi visual, proses kreatif, dan karya siswa Desain
          Komunikasi Visual SMK Yasiska.
        </p>
        <Link
          className="ui-button-link ui-button-link--large mt-8"
          rel="noopener"
          target="_blank"
          to="/explore"
        >
          Explore works{" "}
          <span aria-hidden="true" className="ui-button-link__icon ml-2">
            ↗
          </span>
        </Link>
      </div>
      <HeroComposition idPrefix={`variant-${variant.label.toLowerCase()}`} />
    </section>
  );
}

export function MosaicPreviewPage() {
  return (
    <main className="mosaic-preview page-container">
      <header className="mosaic-preview__header">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
          Yasiska Creative Hub / Temporary visual preview
        </p>
        <h1 className="mt-3 font-editorial text-heading-xl text-ink sm:text-4xl">
          Soft Ambient Mosaic
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted sm:text-base">
          Bandingkan tiga intensitas pada struktur hero Homepage yang sama.
        </p>
      </header>

      <div className="mosaic-preview__grid">
        {variants.map((variant) => (
          <article className="mosaic-preview__panel" key={variant.label}>
            <header className="mosaic-preview__panel-heading">
              <h2
                className="text-sm font-bold uppercase tracking-[0.12em] text-ink"
                id={`mosaic-preview-${variant.label}`}
              >
                {variant.label} — {variant.name}
              </h2>
              <p className="text-xs text-muted">{variant.modifier}</p>
            </header>
            <MosaicVariant variant={variant} />
          </article>
        ))}
      </div>
    </main>
  );
}
