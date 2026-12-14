import { Link, useParams } from "react-router-dom";
import { Card, ErrorState } from "../../components/ui";
import { getCreatorById } from "../../services/creatorService";
import { getPublicWorkById } from "../../services/workService";

type AdminActionPlaceholderPageProps = {
  entity: "Work" | "Creator";
  action: "create" | "edit";
};

export function AdminActionPlaceholderPage({
  action,
  entity,
}: AdminActionPlaceholderPageProps) {
  const { id } = useParams();
  const isEdit = action === "edit";
  const work = entity === "Work" && isEdit && id ? getPublicWorkById(id) : undefined;
  const creator =
    entity === "Creator" && isEdit && id
      ? getCreatorById(id)
      : undefined;
  const recordExists = entity === "Work" ? Boolean(work) : Boolean(creator);
  const listPath = entity === "Work" ? "/admin/works" : "/admin/creators";
  const title =
    isEdit && recordExists
      ? entity === "Work"
        ? work?.work.title
        : creator?.name
      : undefined;

  if (isEdit && !recordExists) {
    return (
      <ErrorState
        action={
          <Link
            className="inline-flex min-h-11 items-center font-semibold text-ink underline underline-offset-4"
            to={listPath}
          >
            Kembali ke {entity} Management
          </Link>
        }
        message={`${entity} tidak ditemukan di repository.`}
        title={`${entity} tidak ditemukan`}
      />
    );
  }

  return (
    <div className="grid gap-8">
      <header>
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">
          Admin workspace
        </p>
        <h1 className="mt-2 font-editorial text-heading-xl text-ink">
          {isEdit ? "Edit" : "Tambah"} {entity}
        </h1>
        {title && <p className="mt-2 text-sm text-muted">{title}</p>}
      </header>

      <Card as="section">
        <h2 className="font-semibold text-ink">
          Form {isEdit ? "edit" : "tambah"} belum tersedia
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Tahap ini hanya menyediakan navigasi dan daftar baca-saja. Data tidak
          dapat dibuat atau diubah dari halaman ini.
        </p>
        <Link
          className="mt-5 inline-flex min-h-11 items-center font-semibold text-ink underline underline-offset-4"
          to={listPath}
        >
          Kembali ke {entity} Management
        </Link>
      </Card>
    </div>
  );
}
