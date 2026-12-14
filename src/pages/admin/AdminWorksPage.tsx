import { Link } from "react-router-dom";
import { Card, EmptyState } from "../../components/ui";
import { getPublicWorks, getWorkCategoryLabel } from "../../services/workService";

export function AdminWorksPage() {
  const works = getPublicWorks();

  return (
    <div className="grid gap-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">
            Admin workspace
          </p>
          <h1 className="mt-2 font-editorial text-heading-xl text-ink">
            Work Management
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Daftar Work yang tersedia di repository prototype.
          </p>
        </div>
        <Link
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-orange-deep focus-visible:outline-offset-4"
          to="/admin/works/new"
        >
          Tambah Work
        </Link>
      </header>

      {works.length > 0 ? (
        <Card as="section" aria-label="Daftar Work" padding="compact">
          <div className="hidden grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_6rem_7rem] gap-4 border-b border-border px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted md:grid">
            <span>Work</span>
            <span>Creator</span>
            <span>Aset</span>
            <span>Aksi</span>
          </div>
          <ul className="divide-y divide-border">
            {works.map(({ work, creators }) => (
              <li
                className="grid gap-4 px-4 py-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_6rem_7rem] md:items-center"
                key={work.id}
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted md:hidden">
                    Work
                  </p>
                  <h2 className="mt-1 font-semibold text-ink">{work.title}</h2>
                  <p className="mt-1 text-sm text-muted">
                    {work.categoryIds
                      .map((categoryId) => getWorkCategoryLabel(categoryId))
                      .join(" · ")}
                  </p>
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted md:hidden">
                    Creator
                  </p>
                  <p className="mt-1 break-words text-sm text-ink">
                    {creators.map((creator) => creator.name).join(", ")}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted md:hidden">
                    Aset
                  </p>
                  <p className="mt-1 text-sm text-ink">
                    {work.assets.length}
                  </p>
                </div>
                <div>
                  <Link
                    aria-label={`Edit Work ${work.title}`}
                    className="text-sm font-semibold text-ink underline underline-offset-4"
                    to={`/admin/works/${work.id}/edit`}
                  >
                    Edit Work
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      ) : (
        <EmptyState
          description="Work akan tampil di sini setelah tersedia di repository."
          title="Belum ada Work"
        />
      )}
    </div>
  );
}
