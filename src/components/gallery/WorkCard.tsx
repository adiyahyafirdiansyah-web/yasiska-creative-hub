import { Link } from "react-router-dom";
import { ArtworkFallback, ArtworkFrame } from "./ArtworkFrame";
import { Card } from "../ui";
import {
  getWorkCategoryLabel,
  type PublicWorkCardItem,
} from "../../services/workService";
import type { WorkAsset } from "../../types";

type WorkCardProps = {
  item: PublicWorkCardItem;
  imageSource?: "cover" | "final";
  linkCreator?: boolean;
  titleAs?: "h2" | "h3";
};

type CardRepresentation =
  | { kind: "image"; source: string }
  | { kind: "fallback"; asset: WorkAsset };

function getCardRepresentation(
  item: PublicWorkCardItem,
  preferredRole: "cover" | "final",
): CardRepresentation | undefined {
  const assets = [...item.work.assets].sort(
    (left, right) => left.order - right.order,
  );
  const hasImageSource = (asset: WorkAsset) =>
    asset.format === "image" &&
    typeof asset.source === "string" &&
    asset.source.trim().length > 0;
  const imageAsset =
    assets.find(
      (asset) =>
        hasImageSource(asset) && asset.roles.includes(preferredRole),
    ) ?? assets.find(hasImageSource);

  if (imageAsset && typeof imageAsset.source === "string") {
    return { kind: "image", source: imageAsset.source };
  }

  const fallbackAsset =
    assets.find(
      (asset) =>
        asset.format !== "image" &&
        asset.roles.includes(preferredRole),
    ) ??
    assets.find(
      (asset) =>
        asset.format !== "image" && asset.roles.includes("cover"),
    ) ??
    assets.find(
      (asset) =>
        asset.format !== "image" && asset.roles.includes("final"),
    ) ??
    assets.find((asset) => asset.format !== "image") ??
    assets[0];

  return fallbackAsset
    ? { kind: "fallback", asset: fallbackAsset }
    : undefined;
}

export function WorkCard({
  imageSource = "cover",
  item,
  linkCreator = false,
  titleAs = "h2",
}: WorkCardProps) {
  const { creators, work } = item;
  const representation = getCardRepresentation(item, imageSource);
  const categories = work.categoryIds
    .map((categoryId) => getWorkCategoryLabel(categoryId))
    .join(" · ");
  const creatorClasses = creators
    .map((creator) => creator.class)
    .filter((className): className is string => Boolean(className))
    .join(", ");
  const Title = titleAs;

  return (
    <Card as="article" className="work-card overflow-hidden p-0">
      <Link
        aria-label={`View ${work.title} project`}
        className="work-card__project group block text-ink"
        to={`/works/${work.id}`}
      >
        {representation?.kind === "image" && (
          <ArtworkFrame
            alt={`${work.title}, ${categories}`}
            src={representation.source}
            variant="thumbnail"
          />
        )}
        {representation?.kind === "fallback" && (
          <ArtworkFallback
            format={representation.asset.format}
            title={representation.asset.title ?? work.title}
          />
        )}
        <div className="px-5 pt-4">
          <p className="text-xs font-bold uppercase tracking-wider text-ink">
            {categories}
          </p>
          <Title className="work-card__title mt-2 font-editorial text-2xl">
            {work.title}
            <span aria-hidden="true" className="work-card__arrow">
              ↗
            </span>
          </Title>
        </div>
      </Link>
      <div className="px-5 pb-5 pt-3">
        <p className="text-sm font-semibold text-ink">
          {creators.map((creator, index) => (
            <span key={creator.id}>
              {linkCreator ? (
                <Link
                  className="underline decoration-transparent underline-offset-4 hover:decoration-ink"
                  to={`/creators/${creator.id}`}
                >
                  {creator.name}
                </Link>
              ) : (
                creator.name
              )}
              {index < creators.length - 1 ? ", " : ""}
            </span>
          ))}
        </p>
        {creatorClasses && (
          <p className="mt-1 text-sm text-ink">{creatorClasses}</p>
        )}
      </div>
    </Card>
  );
}
