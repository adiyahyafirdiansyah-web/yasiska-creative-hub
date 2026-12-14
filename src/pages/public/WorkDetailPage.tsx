import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArtworkFrame } from "../../components/gallery/ArtworkFrame";
import { WorkCard } from "../../components/gallery/WorkCard";
import { PublicNavigation } from "../../components/navigation/PublicNavigation";
import {
  Badge,
  Divider,
  EmptyState,
  ErrorState,
} from "../../components/ui";
import {
  getWorkCategoryLabel,
  getPublicWorkById,
  getRelatedPublicWorks,
  type PublicWorkCardItem,
  type PublicWorkItem,
} from "../../services/workService";
import type {
  WorkAsset,
  WorkAssetFormat,
  WorkAssetRole,
} from "../../types";

type WorkDetailState =
  | {
      status: "ready";
      item: PublicWorkItem;
      relatedWorks: PublicWorkCardItem[];
    }
  | { status: "unavailable" }
  | { status: "error" };

function readWorkDetail(workId: string | undefined): WorkDetailState {
  if (!workId) {
    return { status: "unavailable" };
  }

  try {
    const item = getPublicWorkById(workId);
    if (!item) {
      return { status: "unavailable" };
    }

    return {
      status: "ready",
      item,
      relatedWorks: getRelatedPublicWorks(item),
    };
  } catch (error) {
    console.error("Unable to load public work detail.", error);
    return { status: "error" };
  }
}

function orderedAssets(assets: WorkAsset[]): WorkAsset[] {
  return [...assets].sort((left, right) => left.order - right.order);
}

function formatLabel(format: WorkAssetFormat): string {
  switch (format) {
    case "image":
      return "Image";
    case "video":
      return "Video";
    case "audio":
      return "Audio";
    case "document":
      return "Document";
    case "text":
      return "Text";
    case "link":
      return "Link";
  }
}

const assetRoleLabels: Record<WorkAssetRole, string> = {
  cover: "Cover",
  final: "Final",
  process: "Process",
  attachment: "Attachment",
};

function AssetRoleBadges({ roles }: { roles: WorkAssetRole[] }) {
  if (roles.length === 0) {
    return null;
  }

  return (
    <ul aria-label="Asset roles" className="mt-3 flex flex-wrap gap-2">
      {roles.map((role) => (
        <li key={role}>
          <Badge variant="neutral">{assetRoleLabels[role]}</Badge>
        </li>
      ))}
    </ul>
  );
}

function getSafeAssetUrl(
  source: unknown,
  allowLocalPath: boolean,
): string | undefined {
  if (typeof source !== "string" || !source.trim()) {
    return undefined;
  }

  const candidate = source.trim();
  if (/^https?:\/\//i.test(candidate)) {
    try {
      const url = new URL(candidate);
      if (url.username || url.password) {
        return undefined;
      }
      return url.href;
    } catch {
      return undefined;
    }
  }

  const hasLocalPath =
    candidate.startsWith("/") ||
    candidate.startsWith("./") ||
    candidate.startsWith("../") ||
    candidate.includes("/") ||
    /\.[a-z0-9]{1,10}(?:[?#]|$)/i.test(candidate);
  if (
    !allowLocalPath ||
    candidate.startsWith("//") ||
    candidate.includes(":") ||
    !hasLocalPath
  ) {
    return undefined;
  }

  try {
    const url = new URL(candidate, "https://yasiska.invalid");
    if (url.origin !== "https://yasiska.invalid") {
      return undefined;
    }
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return undefined;
  }
}

function AssetSourceFallback({ format }: { format: WorkAssetFormat }) {
  const messages: Record<WorkAssetFormat, string> = {
    image: "Image source is not available yet.",
    video: "Video source is not available yet.",
    audio: "Audio source is not available yet.",
    document: "Document source is not available yet.",
    text: "Text content is not available yet.",
    link: "External link is not available yet.",
  };

  return <p className="mt-3 text-sm text-muted">{messages[format]}</p>;
}

function WorkAssetRepresentation({
  asset,
  workTitle,
  imageVariant = "thumbnail",
}: {
  asset: WorkAsset;
  workTitle: string;
  imageVariant?: "thumbnail" | "feature" | "process";
}) {
  const [mediaFailed, setMediaFailed] = useState(false);

  if (asset.format === "text") {
    if (typeof asset.source !== "string" || !asset.source.trim()) {
      return <AssetSourceFallback format={asset.format} />;
    }
    return (
      <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-ink">
        {asset.source}
      </p>
    );
  }

  if (asset.format === "image") {
    const imageSource = getSafeAssetUrl(asset.source, true);
    if (!imageSource) {
      return <AssetSourceFallback format={asset.format} />;
    }
    return (
      <ArtworkFrame
        alt={`${workTitle}: ${asset.title ?? "work image"}`}
        src={imageSource}
        variant={imageVariant}
      />
    );
  }

  const source =
    asset.format === "link"
      ? getSafeAssetUrl(asset.source, false)
      : getSafeAssetUrl(asset.source, true);
  if (!source || mediaFailed) {
    return <AssetSourceFallback format={asset.format} />;
  }

  if (asset.format === "audio") {
    return (
      <audio
        aria-label={asset.title ?? "Audio asset"}
        className="mt-3 w-full max-w-2xl"
        controls
        onError={() => setMediaFailed(true)}
        preload="metadata"
        src={source}
      >
        Your browser does not support audio playback.
      </audio>
    );
  }

  if (asset.format === "video") {
    return (
      <video
        aria-label={asset.title ?? "Video asset"}
        className="mt-3 max-h-[70vh] w-full max-w-3xl rounded-card bg-ink object-contain"
        controls
        onError={() => setMediaFailed(true)}
        playsInline
        preload="metadata"
        src={source}
      >
        Your browser does not support video playback.
      </video>
    );
  }

  if (asset.format === "document") {
    return (
      <a
        aria-label={`Open ${asset.title ?? "document"} in a new tab`}
        className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink underline underline-offset-4"
        href={source}
        rel="noopener noreferrer"
        target="_blank"
      >
        Open document <span aria-hidden="true">↗</span>
      </a>
    );
  }

  return (
    <a
      aria-label={`Open ${asset.title ?? "external link"} in a new tab`}
      className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink underline underline-offset-4"
      href={source}
      rel="noopener noreferrer"
      target="_blank"
    >
      Visit link <span aria-hidden="true">↗</span>
    </a>
  );
}

function PublicPageFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-warm-white text-ink">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
        href="#work-main-content"
      >
        Skip to main content
      </a>
      <PublicNavigation />
      <main id="work-main-content" tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}

function WorkUnavailable() {
  return (
    <section className="page-container py-16 sm:py-24">
      <EmptyState
        action={
          <Link
            className="ui-button-link mt-2"
            to="/explore"
          >
            Return to Explore
          </Link>
        }
        description="This work may have been removed or is not available."
        title="Work unavailable."
      />
    </section>
  );
}

function WorkLoadError() {
  return (
    <section className="page-container py-16 sm:py-24">
      <ErrorState message="We couldn't load this work right now. Please try again later." />
    </section>
  );
}

export function WorkDetailPage() {
  const { id } = useParams<{ id: string }>();
  const detail = useMemo(() => readWorkDetail(id), [id]);

  if (detail.status !== "ready") {
    return (
      <PublicPageFrame>
        {detail.status === "error" ? <WorkLoadError /> : <WorkUnavailable />}
      </PublicPageFrame>
    );
  }

  const { work } = detail.item;
  const categories = work.categoryIds.map((categoryId) =>
    getWorkCategoryLabel(categoryId),
  );
  const orderedWorkAssets = orderedAssets(work.assets);
  const primaryImageAsset =
    orderedWorkAssets.find(
      (asset) =>
        asset.format === "image" && asset.roles.includes("final"),
    ) ??
    orderedWorkAssets.find(
      (asset) =>
        asset.format === "image" && asset.roles.includes("cover"),
    );
  const primaryImageId = primaryImageAsset?.id;
  const processAssets = orderedWorkAssets.filter(
    (asset) =>
      asset.roles.includes("process") && asset.id !== primaryImageId,
  );
  const additionalAssets = orderedWorkAssets.filter(
    (asset) =>
      asset.id !== primaryImageId && !asset.roles.includes("process"),
  );

  return (
    <PublicPageFrame>
      <header className="page-container ambient-mosaic ambient-mosaic--secondary pt-8 sm:pt-12">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-ink">
            <li>
              <Link className="underline underline-offset-4" to="/">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link className="underline underline-offset-4" to="/explore">
                Explore
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold">
              {work.title}
            </li>
          </ol>
        </nav>

        <div className="mt-9 max-w-4xl sm:mt-12">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Badge key={category} variant="neutral">
                {category}
              </Badge>
            ))}
          </div>
          <h1 className="mt-4 break-words font-editorial text-4xl leading-tight sm:text-5xl lg:text-6xl">
            {work.title}
          </h1>
          {work.description && (
            <p className="mt-5 max-w-3xl text-base leading-7 text-ink sm:text-lg sm:leading-8">
              {work.description}
            </p>
          )}
          <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink">
            {detail.item.creators.map((creator) => (
              <p className="font-semibold" key={creator.id}>
                <Link
                  className="underline underline-offset-4"
                  to={`/creators/${creator.id}`}
                >
                  {creator.name}
                </Link>
                {creator.class && (
                  <span className="font-normal text-muted">
                    {" "}
                    · {creator.class}
                  </span>
                )}
                {creator.contribution && (
                  <span className="block font-normal text-muted">
                    {creator.contribution}
                  </span>
                )}
              </p>
            ))}
          </div>
        </div>
      </header>

      {primaryImageAsset ? (
        <section
          aria-label="Primary image representation"
          className="page-container mt-8 sm:mt-12"
        >
          <WorkAssetRepresentation
            asset={primaryImageAsset}
            imageVariant="feature"
            workTitle={work.title}
          />
          <AssetRoleBadges roles={primaryImageAsset.roles} />
        </section>
      ) : null}

      {work.assets.length > 0 && (
        <section
          aria-label="Work asset formats"
          className="page-container mt-6"
        >
          <p className="text-sm text-muted">
            Format aset:{" "}
            {[...new Set(work.assets.map((asset) => formatLabel(asset.format)))].join(", ")}
          </p>
        </section>
      )}

      {additionalAssets.length > 0 && (
        <section
          aria-labelledby="additional-assets-title"
          className="page-container mt-8 sm:mt-10"
        >
          <h2
            className="font-editorial text-heading-xl"
            id="additional-assets-title"
          >
            Additional work assets
          </h2>
          <ul className="mt-5 divide-y divide-border border-y border-border">
            {additionalAssets.map((asset) => (
              <li className="py-5" key={asset.id}>
                <h3 className="text-sm font-bold text-ink">
                  {asset.title ?? formatLabel(asset.format)}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-muted">
                  {formatLabel(asset.format)}
                </p>
                <AssetRoleBadges roles={asset.roles} />
                <WorkAssetRepresentation
                  asset={asset}
                  workTitle={work.title}
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      {processAssets.length > 0 && (
        <>
          <Divider />
          <section
            aria-labelledby="creative-process-title"
            className="page-container py-14 sm:py-20"
          >
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink">
                Behind the work
              </p>
              <h2
                className="mt-2 font-editorial text-heading-xl"
                id="creative-process-title"
              >
                Creative process
              </h2>
            </div>
            <ol className="mt-8">
              {processAssets.map((asset, index) => (
                <li
                  className="grid gap-5 border-t border-border py-7 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-8 sm:py-9"
                  key={asset.id}
                >
                  <p
                    aria-hidden="true"
                    className="font-editorial text-2xl text-muted"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(16rem,0.8fr)] md:items-start">
                    <div>
                      <h3 className="font-editorial text-2xl leading-snug">
                        {asset.title ?? formatLabel(asset.format)}
                      </h3>
                      <p className="mt-3 max-w-2xl text-sm leading-7 text-ink">
                        {formatLabel(asset.format)}
                      </p>
                      <AssetRoleBadges roles={asset.roles} />
                    </div>
                    <WorkAssetRepresentation
                      asset={asset}
                      imageVariant="process"
                      workTitle={work.title}
                    />
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </>
      )}

      {detail.relatedWorks.length > 0 && (
        <>
          <Divider />
          <section
            aria-labelledby="related-works-title"
            className="page-container py-14 sm:py-20"
          >
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink">
                  Continue exploring
                </p>
                <h2
                  className="mt-2 font-editorial text-heading-xl"
                  id="related-works-title"
                >
                  Related works
                </h2>
              </div>
              <Link
                className="min-h-11 text-sm font-bold text-ink underline underline-offset-4"
                to="/explore"
              >
                View all works
              </Link>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {detail.relatedWorks.map((item) => (
                <WorkCard
                  imageSource="final"
                  item={item}
                  key={item.work.id}
                  titleAs="h3"
                />
              ))}
            </div>
          </section>
        </>
      )}
    </PublicPageFrame>
  );
}
