import { useState } from "react";
import { Link } from "react-router-dom";
import { Button, Card, EmptyState, Modal } from "../../components/ui";
import {
  CreatorHasWorksError,
  deleteCreator,
  getCreatorWorkReferences,
  getCreators,
  type CreatorWorkReference,
} from "../../services/creatorService";
import type { Creator } from "../../types";

type CreatorDeleteTarget = {
  creator: Creator;
  works: CreatorWorkReference[];
};

export function AdminCreatorsPage() {
  const creatorRows = getCreators()
    .map((creator) => ({
      creator,
      works: getCreatorWorkReferences(creator.id),
    }))
    .sort((left, right) =>
      left.creator.name.localeCompare(right.creator.name),
    );
  const [deleteTarget, setDeleteTarget] = useState<CreatorDeleteTarget | null>(
    null,
  );
  const [deleteError, setDeleteError] = useState<string>();

  function requestDelete(creator: Creator) {
    setDeleteError(undefined);
    setDeleteTarget({
      creator,
      works: getCreatorWorkReferences(creator.id),
    });
  }

  function handleDelete() {
    if (!deleteTarget || deleteTarget.works.length > 0) {
      return;
    }

    try {
      deleteCreator(deleteTarget.creator.id);
      setDeleteTarget(null);
    } catch (error) {
      if (error instanceof CreatorHasWorksError) {
        setDeleteTarget({ ...deleteTarget, works: error.works });
      } else if (error instanceof Error) {
        setDeleteError(error.message);
      } else {
        throw error;
      }
    }
  }

  return (
    <div className="grid gap-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">
            Admin workspace
          </p>
          <h1 className="mt-2 font-editorial text-heading-xl text-ink">
            Creator Management
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Kelola identitas Creator, termasuk Creator tanpa Work terkait.
          </p>
        </div>
        <Link
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-orange-deep focus-visible:outline-offset-4"
          to="/admin/creators/new"
        >
          Tambah Creator
        </Link>
      </header>

      {creatorRows.length > 0 ? (
        <Card as="section" aria-label="Daftar Creator" padding="compact">
          <div className="hidden grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_7rem_11rem] gap-4 border-b border-border px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted md:grid">
            <span>Creator</span>
            <span>Kelas</span>
            <span>Jumlah Work</span>
            <span>Aksi</span>
          </div>
          <ul className="divide-y divide-border">
            {creatorRows.map(({ creator, works }) => (
              <li
                className="grid gap-4 px-4 py-4 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_7rem_11rem] md:items-center"
                key={creator.id}
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted md:hidden">
                    Creator
                  </p>
                  <h2 className="mt-1 break-words font-semibold text-ink">
                    {creator.name}
                  </h2>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted md:hidden">
                    Kelas
                  </p>
                  <p className="mt-1 text-sm text-ink">
                    {creator.class ?? "Tidak dicantumkan"}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted md:hidden">
                    Jumlah Work
                  </p>
                  <p className="mt-1 text-sm text-ink">{works.length}</p>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <Link
                    aria-label={`Edit Creator ${creator.name}`}
                    className="text-sm font-semibold text-ink underline underline-offset-4"
                    to={`/admin/creators/${creator.id}/edit`}
                  >
                    Edit
                  </Link>
                  <Button
                    aria-label={`Hapus Creator ${creator.name}`}
                    onClick={() => requestDelete(creator)}
                    type="button"
                    variant="ghost"
                  >
                    Hapus
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      ) : (
        <EmptyState
          action={
            <Link className="ui-button-link mt-2" to="/admin/creators/new">
              Tambah Creator
            </Link>
          }
          description="Creator akan tampil di sini setelah tersedia di repository."
          title="Belum ada Creator"
        />
      )}

      <Modal
        description={
          deleteTarget?.works.length
            ? "Creator yang masih terhubung dengan Work tidak dapat dihapus. Work terkait tidak akan diubah."
            : "Creator akan dihapus dari repository. Work tidak akan diubah."
        }
        onClose={() => {
          setDeleteTarget(null);
          setDeleteError(undefined);
        }}
        open={Boolean(deleteTarget)}
        title="Hapus Creator?"
      >
        {deleteTarget && (
          <div className="grid gap-4">
            <p className="font-semibold text-ink">{deleteTarget.creator.name}</p>
            {deleteTarget.works.length > 0 ? (
              <div>
                <p className="text-sm text-muted">Work yang masih terkait:</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink">
                  {deleteTarget.works.map((work) => (
                    <li key={work.id}>{work.title}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="text-sm text-muted">
                Creator ini tidak memiliki Work terkait.
              </p>
            )}
            {deleteError && (
              <p className="text-sm text-red-800" role="alert">
                {deleteError}
              </p>
            )}
            <div className="flex flex-wrap justify-end gap-3">
              <Button
                onClick={() => setDeleteTarget(null)}
                type="button"
                variant="secondary"
              >
                Tutup
              </Button>
              {deleteTarget.works.length === 0 && (
                <Button onClick={handleDelete} type="button">
                  Hapus Creator
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
