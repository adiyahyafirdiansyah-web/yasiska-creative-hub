import { useMemo, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { WorkCard } from "../../components/gallery/WorkCard";
import { PublicNavigation } from "../../components/navigation/PublicNavigation";
import { Badge, EmptyState, ErrorState } from "../../components/ui";
import {
  getPublicCreatorProfileById,
  getPublicWorksByCreator,
  type PublicCreatorProfile,
  type PublicWorkCardItem,
} from "../../services/workService";

type CreatorProfileState =
  | {
      status: "ready";
      profile: PublicCreatorProfile;
      works: PublicWorkCardItem[];
    }
  | { status: "unavailable" }
  | { status: "error" };

function readCreatorProfile(
  creatorId: string | undefined,
): CreatorProfileState {
  if (!creatorId) {
    return { status: "unavailable" };
  }

  try {
    const profile = getPublicCreatorProfileById(creatorId);
    if (!profile) {
      return { status: "unavailable" };
    }

    return {
      status: "ready",
      profile,
      works: getPublicWorksByCreator(creatorId),
    };
  } catch (error) {
    console.error("Unable to load public creator profile.", error);
    return { status: "error" };
  }
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function getSafePortfolioUrl(value: string | undefined): string | undefined {
  const candidate = value?.trim();
  if (!candidate) {
    return undefined;
  }

  try {
    const url = new URL(candidate);
    if (
      (url.protocol === "http:" || url.protocol === "https:") &&
      !url.username &&
      !url.password
    ) {
      return url.href;
    }
  } catch {
    return undefined;
  }

  return undefined;
}

function PublicPageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-warm-white text-ink">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
        href="#creator-main-content"
      >
        Skip to main content
      </a>
      <PublicNavigation />
      <main id="creator-main-content" tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}

function CreatorUnavailable() {
  return (
    <section className="page-container py-16 sm:py-24">
      <EmptyState
        action={
          <Link
            className="ui-button-link mt-2"
            to="/explore"
          >
            Explore works
          </Link>
        }
        description="This creator profile is not available."
        title="Profile unavailable."
      />
    </section>
  );
}

function CreatorLoadError() {
  return (
    <section className="page-container py-16 sm:py-24">
      <ErrorState message="We couldn't load this profile right now. Please try again later." />
    </section>
  );
}

export function CreatorProfilePage() {
  const { id } = useParams<{ id: string }>();
  const result = useMemo(() => readCreatorProfile(id), [id]);

  if (result.status !== "ready") {
    return (
      <PublicPageFrame>
        {result.status === "error" ? (
          <CreatorLoadError />
        ) : (
          <CreatorUnavailable />
        )}
      </PublicPageFrame>
    );
  }

  const { profile, works } = result;
  const interests = (profile.interests ?? []).filter(
    (interest) => interest.trim().length > 0,
  );
  const portfolioUrl = getSafePortfolioUrl(profile.portfolioUrl);

  return (
    <PublicPageFrame>
      <header className="page-container ambient-mosaic ambient-mosaic--secondary py-12 sm:py-16">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
          {profile.photo ? (
            <img
              alt={`Profile image of ${profile.name}`}
              className="size-28 rounded-card border border-border bg-white object-cover sm:size-36"
              height="144"
              src={profile.photo}
              width="144"
            />
          ) : (
            <div
              aria-label={`Initials for ${profile.name}`}
              className="grid size-28 place-items-center rounded-card border border-border bg-white font-editorial text-3xl text-ink sm:size-36 sm:text-4xl"
              role="img"
            >
              {getInitials(profile.name)}
            </div>
          )}

          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink">
              Creative profile
            </p>
            <h1 className="mt-3 break-words font-editorial text-display leading-tight">
              {profile.name}
            </h1>
            {profile.class && (
              <p className="mt-3 text-sm font-semibold text-ink">
                {profile.class}
              </p>
            )}
            {profile.bio?.trim() && (
              <p className="mt-5 max-w-2xl text-base leading-7 text-ink">
                {profile.bio}
              </p>
            )}
            {portfolioUrl && (
              <a
                aria-label={`Open ${profile.name}'s portfolio in a new tab`}
                className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink underline underline-offset-4"
                href={portfolioUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                View portfolio <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>

        {interests.length > 0 && (
          <section
            aria-labelledby="creative-interests-title"
            className="mt-8"
          >
            <h2
              className="text-sm font-bold"
              id="creative-interests-title"
            >
              Creative interests
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {interests.map((interest) => (
                <li key={interest}>
                  <Badge variant="neutral">{interest}</Badge>
                </li>
              ))}
            </ul>
          </section>
        )}
      </header>

      <section
        aria-labelledby="published-works-title"
        className="page-container border-t border-border py-12 sm:py-16"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink">
              Featured in the Showcase
            </p>
            <h2
              className="mt-2 font-editorial text-heading-xl"
              id="published-works-title"
            >
              Published works
            </h2>
          </div>
          <Link
            className="min-h-11 text-sm font-bold text-ink underline underline-offset-4"
            to="/explore"
          >
            Explore all works
          </Link>
        </div>

        {works.length === 0 ? (
          <div className="mt-8">
            <EmptyState
              action={
                <Link
                  className="ui-button-link mt-2"
                  to="/explore"
                >
                  Browse Explore
                </Link>
              }
              description="Karya yang dipublikasikan akan muncul di sini."
              title="Belum ada karya yang dipublikasikan."
            />
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {works.map((item) => (
              <WorkCard item={item} key={item.work.id} titleAs="h3" />
            ))}
          </div>
        )}
      </section>
    </PublicPageFrame>
  );
}
