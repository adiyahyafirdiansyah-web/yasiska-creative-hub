import { Link } from "react-router-dom";
import { Card, EmptyState } from "../../components/ui";
import { getCreators } from "../../services/creatorService";
import {
  getPublicWorks,
  getWorkCategoryLabel,
} from "../../services/workService";

function workTimestamp(createdAt?: string): number {
  if (!createdAt) {
    return 0;
  }

  const timestamp = Date.parse(createdAt);
  return Number.isFinite(timestamp) ? timestamp : 0;
}

export function AdminDashboardPage() {
  const works = getPublicWorks();
  const creators = getCreators();
  const latestWorks = [...works]
    .sort(
      (left, right) =>
        workTimestamp(right.work.createdAt) -
          workTimestamp(left.work.createdAt) ||
        left.work.id.localeCompare(right.work.id),
    )
    .slice(0, 4);

  return (
    <div className="grid gap-8">
      <header>
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">
          Overview
        </p>
        <h1 className="mt-2 font-editorial text-heading-xl text-ink">
          Dashboard
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Ringkasan katalog Work dan Creator dalam prototype.
        </p>
      </header>

      <section aria-label="Ringkasan data" className="grid gap-4 sm:grid-cols-2">
        <Link className="rounded-card focus-visible:outline-offset-4" to="/admin/works">
          <Card className="h-full transition-colors hover:border-orange-deep">
            <p className="text-sm font-medium text-muted">Jumlah Work</p>
            <p className="mt-3 text-3xl font-semibold text-ink">{works.length}</p>
            <p className="mt-2 text-sm text-muted">Buka Work Management</p>
          </Card>
        </Link>
        <Link className="rounded-card focus-visible:outline-offset-4" to="/admin/creators">
          <Card className="h-full transition-colors hover:border-orange-deep">
            <p className="text-sm font-medium text-muted">Jumlah Creator</p>
            <p className="mt-3 text-3xl font-semibold text-ink">
              {creators.length}
            </p>
            <p className="mt-2 text-sm text-muted">Buka Creator Management</p>
          </Card>
        </Link>
      </section>

      <Card as="section" aria-labelledby="latest-works-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-muted">Katalog</p>
            <h2
              className="mt-1 font-editorial text-heading-lg text-ink"
              id="latest-works-heading"
            >
              Work terbaru
            </h2>
          </div>
          <Link
            className="text-sm font-semibold text-ink underline underline-offset-4"
            to="/admin/works"
          >
            Lihat semua Work
          </Link>
        </div>

        {latestWorks.length > 0 ? (
          <ul className="mt-5 divide-y divide-border">
            {latestWorks.map(({ work, creators: workCreators }) => (
              <li className="py-4 first:pt-0 last:pb-0" key={work.id}>
                <h3 className="font-semibold text-ink">{work.title}</h3>
                <p className="mt-1 text-sm text-muted">
                  {work.categoryIds
                    .map((categoryId) => getWorkCategoryLabel(categoryId))
                    .join(" · ")}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {workCreators.map((creator) => creator.name).join(", ")}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            description="Belum ada Work dalam repository."
            title="Belum ada Work"
          />
        )}
      </Card>
    </div>
  );
}
