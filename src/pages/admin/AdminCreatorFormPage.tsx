import { useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Button,
  Card,
  ErrorState,
  Input,
  Textarea,
} from "../../components/ui";
import {
  createCreator,
  getCreatorById,
  getCreatorValidationIssues,
  updateCreator,
  CreatorValidationError,
  type CreatorValidationIssue,
} from "../../services/creatorService";
import type { CreatorWriteInput } from "../../services/workRepository";

type CreatorFormState = {
  name: string;
  className: string;
  photo: string;
  bio: string;
  interests: string;
  portfolioUrl: string;
};

function getInitialFormState(creator: ReturnType<typeof getCreatorById>): CreatorFormState {
  return {
    name: creator?.name ?? "",
    className: creator?.class ?? "",
    photo: creator?.photo ?? "",
    bio: creator?.bio ?? "",
    interests: creator?.interests?.join("\n") ?? "",
    portfolioUrl: creator?.portfolioUrl ?? "",
  };
}

export function AdminCreatorFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const creator = id ? getCreatorById(id) : undefined;
  const [form, setForm] = useState(() => getInitialFormState(creator));
  const [issues, setIssues] = useState<CreatorValidationIssue[]>([]);
  const [submitError, setSubmitError] = useState<string>();

  if (isEdit && !creator) {
    return (
      <ErrorState
        action={
          <Link
            className="inline-flex min-h-11 items-center font-semibold text-ink underline underline-offset-4"
            to="/admin/creators"
          >
            Kembali ke Creator Management
          </Link>
        }
        message="Creator tidak ditemukan di repository."
        title="Creator tidak ditemukan"
      />
    );
  }

  function setField<K extends keyof CreatorFormState>(
    key: K,
    value: CreatorFormState[K],
  ) {
    setForm((current) => ({ ...current, [key]: value }));
    setIssues([]);
    setSubmitError(undefined);
  }

  function createWriteInput(): CreatorWriteInput {
    return {
      name: form.name,
      class: form.className,
      photo: form.photo,
      bio: form.bio,
      interests: form.interests.split(/\r?\n/),
      portfolioUrl: form.portfolioUrl,
    };
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(undefined);
    const input = createWriteInput();
    const validationIssues = getCreatorValidationIssues(input);
    setIssues(validationIssues);
    if (validationIssues.length > 0) {
      return;
    }

    try {
      if (isEdit && id) {
        updateCreator(id, input);
      } else {
        createCreator(input);
      }
      navigate("/admin/creators");
    } catch (error) {
      if (error instanceof CreatorValidationError) {
        setIssues(error.issues);
      } else if (error instanceof Error) {
        setSubmitError(error.message);
      } else {
        throw error;
      }
    }
  }

  const nameIssue = issues.find((issue) => issue.field === "name")?.message;
  const portfolioUrlIssue = issues.find(
    (issue) => issue.field === "portfolioUrl",
  )?.message;

  return (
    <div className="grid gap-8">
      <header>
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">
          Admin workspace
        </p>
        <h1 className="mt-2 font-editorial text-heading-xl text-ink">
          {isEdit ? "Edit Creator" : "Tambah Creator"}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Creator adalah identitas kreator, bukan akun pengguna. Perubahan data
          tidak mengubah Work yang terhubung.
        </p>
      </header>

      {submitError && (
        <ErrorState message={submitError} title="Creator tidak dapat disimpan" />
      )}
      {issues.length > 0 && (
        <div
          className="rounded-card border border-red-300 bg-red-50 p-4 text-sm text-red-900"
          role="alert"
        >
          <p className="font-semibold">Periksa kembali data Creator:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {issues.map((issue) => (
              <li key={issue.field}>{issue.message}</li>
            ))}
          </ul>
        </div>
      )}

      <form className="grid gap-6" noValidate onSubmit={handleSubmit}>
        <Card as="section">
          <h2 className="font-editorial text-heading-lg text-ink">
            Informasi Creator
          </h2>
          <div className="mt-5 grid gap-5">
            <Input
              error={nameIssue}
              label="Nama"
              onChange={(event) => setField("name", event.target.value)}
              required
              value={form.name}
            />
            <Input
              label="Kelas"
              onChange={(event) => setField("className", event.target.value)}
              value={form.className}
            />
            <Input
              hint="Sumber foto opsional; unggah file belum tersedia."
              label="Foto"
              onChange={(event) => setField("photo", event.target.value)}
              value={form.photo}
            />
            <Textarea
              label="Bio"
              onChange={(event) => setField("bio", event.target.value)}
              rows={4}
              value={form.bio}
            />
            <Textarea
              hint="Opsional; masukkan satu minat pada setiap baris."
              label="Minat"
              onChange={(event) => setField("interests", event.target.value)}
              rows={4}
              value={form.interests}
            />
            <Input
              error={portfolioUrlIssue}
              hint="Opsional; gunakan URL HTTP atau HTTPS."
              label="Portfolio URL"
              onChange={(event) =>
                setField("portfolioUrl", event.target.value)
              }
              type="url"
              value={form.portfolioUrl}
            />
          </div>
        </Card>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            className="inline-flex min-h-11 items-center font-semibold text-ink underline underline-offset-4"
            to="/admin/creators"
          >
            Batal dan kembali
          </Link>
          <Button type="submit">
            {isEdit ? "Simpan perubahan" : "Simpan Creator"}
          </Button>
        </div>
      </form>
    </div>
  );
}
