import { useMemo, useState } from "react";
import { WorkCard } from "../../components/gallery/WorkCard";
import { PublicNavigation } from "../../components/navigation/PublicNavigation";
import { Button, EmptyState, Input, Select } from "../../components/ui";
import {
  getWorkCategories,
  getPublicWorks,
  type PublicWorkItem,
} from "../../services/workService";
import type { Work, WorkCategoryId } from "../../types";

const INITIAL_VISIBLE_WORKS = 3;
const WORKS_PER_BATCH = 2;
const categories = getWorkCategories();

type SortMode = "curated" | "newest" | "oldest";

function isWorkCategoryId(value: string): value is WorkCategoryId {
  return categories.some((category) => category.id === value);
}

function readCategory(value: string): WorkCategoryId | "all" {
  if (value === "all" || isWorkCategoryId(value)) {
    return value;
  }
  throw new Error(`Unknown work category ID: ${value}`);
}

function readSortMode(value: string): SortMode {
  if (value === "curated" || value === "newest" || value === "oldest") {
    return value;
  }
  throw new Error(`Unknown work sort mode: ${value}`);
}

function publicationTime(work: Work): number {
  if (!work.createdAt) {
    return 0;
  }
  const timestamp = Date.parse(work.createdAt);
  if (!Number.isFinite(timestamp)) {
    throw new RangeError(`Invalid Work creation timestamp: ${work.id}`);
  }
  return timestamp;
}

function newestFirst(left: PublicWorkItem, right: PublicWorkItem): number {
  return (
    publicationTime(right.work) - publicationTime(left.work) ||
    left.work.id.localeCompare(right.work.id)
  );
}

function oldestFirst(left: PublicWorkItem, right: PublicWorkItem): number {
  return (
    publicationTime(left.work) - publicationTime(right.work) ||
    left.work.id.localeCompare(right.work.id)
  );
}

export function ExplorePage() {
  const publicWorks = getPublicWorks();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<WorkCategoryId | "all">("all");
  const [sortMode, setSortMode] = useState<SortMode>("curated");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_WORKS);

  const filteredWorks = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const matches = publicWorks.filter(({ creators, work }) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${work.title} ${creators.map((creator) => creator.name).join(" ")} ${work.description ?? ""}`
          .toLowerCase()
          .includes(normalizedQuery);
      const matchesCategory =
        selectedCategory === "all" ||
        work.categoryIds.includes(selectedCategory);

      return matchesQuery && matchesCategory;
    });

    if (sortMode === "newest") {
      return matches.sort(newestFirst);
    }
    if (sortMode === "oldest") {
      return matches.sort(oldestFirst);
    }
    return matches;
  }, [publicWorks, searchQuery, selectedCategory, sortMode]);

  const visibleWorks = filteredWorks.slice(0, visibleCount);
  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedCategory !== "all" ||
    sortMode !== "curated";

  function resetFilters() {
    setSearchQuery("");
    setSelectedCategory("all");
    setSortMode("curated");
    setVisibleCount(INITIAL_VISIBLE_WORKS);
  }

  return (
    <div className="min-h-screen bg-warm-white text-ink">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
        href="#explore-main-content"
      >
        Skip to main content
      </a>
      <PublicNavigation />
      <main id="explore-main-content" tabIndex={-1}>
        <header className="ambient-mosaic ambient-mosaic--secondary page-container grid gap-3 py-6 sm:gap-4 sm:py-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-12 lg:py-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink">
              Curated student work
            </p>
            <h1 className="mt-2 font-editorial text-display leading-tight text-ink">
              Explore the works.
            </h1>
          </div>
          <p className="max-w-2xl text-sm leading-6 text-ink sm:text-base sm:leading-7 lg:pb-1 lg:text-lg lg:leading-8">
            Telusuri karya siswa DKV SMK Yasiska, temukan beragam disiplin,
            pendekatan visual, dan proses kreatif.
          </p>
        </header>

        <section
          aria-labelledby="work-gallery-title"
          className="page-container pb-16 sm:pb-20"
        >
          <h2 className="sr-only" id="work-gallery-title">
            Work gallery
          </h2>
          <div className="explore-filter-panel grid grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-[1.4fr_0.8fr_0.8fr]">
            <div className="col-span-2 lg:col-span-1">
              <Input
                label="Search by title or creator"
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setVisibleCount(INITIAL_VISIBLE_WORKS);
                }}
                placeholder="Search works"
                type="search"
                value={searchQuery}
              />
            </div>
            <Select
              label="Category"
              onChange={(event) => {
                setSelectedCategory(readCategory(event.target.value));
                setVisibleCount(INITIAL_VISIBLE_WORKS);
              }}
              value={selectedCategory}
            >
              <option value="all">All categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.label}
                </option>
              ))}
            </Select>
            <Select
              label="Sort by"
              onChange={(event) => {
                setSortMode(readSortMode(event.target.value));
                setVisibleCount(INITIAL_VISIBLE_WORKS);
              }}
              value={sortMode}
            >
              <option value="curated">Curated selection</option>
              <option value="newest">Terbaru</option>
              <option value="oldest">Terlama</option>
            </Select>
          </div>

          <div className="mt-4 flex min-h-11 flex-wrap items-center justify-between gap-3">
            <p aria-live="polite" className="text-sm text-ink" role="status">
              Showing {Math.min(visibleCount, filteredWorks.length)} of{" "}
              {filteredWorks.length} works
            </p>
            {hasActiveFilters && filteredWorks.length > 0 && (
              <Button onClick={resetFilters} variant="ghost">
                Reset filters
              </Button>
            )}
          </div>

          {filteredWorks.length === 0 ? (
            <div className="mt-4">
              <EmptyState
                action={
                  <Button onClick={resetFilters} variant="secondary">
                    Reset filters
                  </Button>
                }
                description="Belum ada karya yang cocok dengan pencarianmu."
                title="No works found."
              />
            </div>
          ) : (
            <>
              <div className="explore-gallery mt-3 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {visibleWorks.map((item) => (
                  <div className="explore-gallery__item" key={item.work.id}>
                    <WorkCard
                      item={item}
                      linkCreator
                    />
                  </div>
                ))}
              </div>
              {filteredWorks.length > visibleCount && (
                <div className="mt-10 flex justify-center">
                  <Button
                    onClick={() =>
                      setVisibleCount((count) => count + WORKS_PER_BATCH)
                    }
                    variant="secondary"
                  >
                    Load more works
                  </Button>
                </div>
              )}
            </>
          )}
        </section>
      </main>
    </div>
  );
}
