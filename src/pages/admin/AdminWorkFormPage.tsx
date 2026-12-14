import { useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Button,
  Card,
  ErrorState,
  Input,
  Modal,
  Select,
  Textarea,
} from "../../components/ui";
import { getCreators } from "../../services/creatorService";
import {
  createWork,
  deleteWork,
  getPublicWorkById,
  getWorkCategories,
  updateWork,
  validateWorkWriteInput,
  WorkValidationError,
  type WorkValidationIssue,
} from "../../services/workService";
import type {
  WorkAssetFormat,
  WorkAssetRole,
} from "../../types";

type AssetDraft = {
  draftKey: string;
  id?: string;
  title: string;
  format: WorkAssetFormat;
  source: string;
  roles: WorkAssetRole[];
};

type WorkFormState = {
  title: string;
  description: string;
  categoryIds: string[];
  creators: Array<{ creatorId: string; contribution?: string }>;
  assets: AssetDraft[];
};

const assetFormats: Array<{ value: WorkAssetFormat; label: string }> = [
  { value: "image", label: "Image" },
  { value: "video", label: "Video" },
  { value: "audio", label: "Audio" },
  { value: "document", label: "Document" },
  { value: "text", label: "Text" },
  { value: "link", label: "Link" },
];

const assetRoles: Array<{ value: WorkAssetRole; label: string }> = [
  { value: "cover", label: "Cover" },
  { value: "final", label: "Final" },
  { value: "process", label: "Process" },
  { value: "attachment", label: "Attachment" },
];

let draftSequence = 0;

function createAssetDraft(): AssetDraft {
  draftSequence += 1;
  return {
    draftKey: `asset-draft-${draftSequence}`,
    title: "",
    format: "image",
    source: "",
    roles: [],
  };
}

function getInitialFormState(
  item: ReturnType<typeof getPublicWorkById>,
): WorkFormState {
  if (!item) {
    return {
      title: "",
      description: "",
      categoryIds: [],
      creators: [],
      assets: [],
    };
  }

  return {
    title: item.work.title,
    description: item.work.description ?? "",
    categoryIds: [...item.work.categoryIds],
    creators: item.creators.map(({ id, contribution }) => ({
      creatorId: id,
      contribution,
    })),
    assets: item.work.assets.map((asset) => ({
      draftKey: asset.id,
      id: asset.id,
      title: asset.title ?? "",
      format: asset.format,
      source: typeof asset.source === "string" ? asset.source : "",
      roles: [...asset.roles],
    })),
  };
}

export function AdminWorkFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const item = id ? getPublicWorkById(id) : undefined;
  const creators = getCreators();
  const categories = getWorkCategories();
  const [form, setForm] = useState(() => getInitialFormState(item));
  const [issues, setIssues] = useState<WorkValidationIssue[]>([]);
  const [submitError, setSubmitError] = useState<string>();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  if (isEdit && !item) {
    return (
      <ErrorState
        action={
          <Link
            className="inline-flex min-h-11 items-center font-semibold text-ink underline underline-offset-4"
            to="/admin/works"
          >
            Kembali ke Work Management
          </Link>
        }
        message="Work tidak ditemukan di repository."
        title="Work tidak ditemukan"
      />
    );
  }

  function setField<K extends keyof WorkFormState>(
    key: K,
    value: WorkFormState[K],
  ) {
    setForm((current) => ({ ...current, [key]: value }));
    setIssues([]);
    setSubmitError(undefined);
  }

  function toggleCategory(categoryId: string, checked: boolean) {
    setField(
      "categoryIds",
      checked
        ? [...form.categoryIds, categoryId]
        : form.categoryIds.filter((itemId) => itemId !== categoryId),
    );
  }

  function toggleCreator(creatorId: string, checked: boolean) {
    setField(
      "creators",
      checked
        ? [...form.creators, { creatorId }]
        : form.creators.filter((creator) => creator.creatorId !== creatorId),
    );
  }

  function updateAsset(draftKey: string, update: Partial<AssetDraft>) {
    setField(
      "assets",
      form.assets.map((asset) =>
        asset.draftKey === draftKey ? { ...asset, ...update } : asset,
      ),
    );
  }

  function getAssetIssues(assetIndex: number) {
    return issues
      .filter(
        (issue) => issue.field === "assets" && issue.assetIndex === assetIndex,
      )
      .map((issue) => issue.message)
      .join(" ");
  }

  function createWriteInput() {
    return {
      title: form.title,
      description: form.description,
      createdAt: item?.work.createdAt,
      categoryIds: [...form.categoryIds],
      creators: form.creators.map((creator) => ({ ...creator })),
      assets: form.assets.map((asset, order) => ({
        id: asset.id,
        roles: [...asset.roles],
        format: asset.format,
        title: asset.title,
        source: asset.source,
        order: order + 1,
      })),
    };
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(undefined);
    const input = createWriteInput();
    const validationIssues = validateWorkWriteInput(input);
    setIssues(validationIssues);
    if (validationIssues.length > 0) {
      return;
    }

    try {
      const savedItem = isEdit && id
        ? updateWork(id, input)
        : createWork(input);
      navigate(`/works/${savedItem.work.id}`);
    } catch (error) {
      if (error instanceof WorkValidationError) {
        setIssues(error.issues);
      } else if (error instanceof Error) {
        setSubmitError(error.message);
      } else {
        throw error;
      }
    }
  }

  function handleDelete() {
    if (!id) {
      return;
    }

    try {
      deleteWork(id);
      navigate("/admin/works");
    } catch (error) {
      if (error instanceof Error) {
        setSubmitError(error.message);
        setDeleteDialogOpen(false);
      } else {
        throw error;
      }
    }
  }

  const titleIssue = issues.find((issue) => issue.field === "title")?.message;
  const categoryIssue = issues.find(
    (issue) => issue.field === "categories",
  )?.message;
  const creatorIssue = issues.find(
    (issue) => issue.field === "creators",
  )?.message;
  const assetCountIssue = issues.find(
    (issue) => issue.field === "assets" && issue.assetIndex === undefined,
  )?.message;

  return (
    <div className="grid gap-8">
      <header>
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">
          Admin workspace
        </p>
        <h1 className="mt-2 font-editorial text-heading-xl text-ink">
          {isEdit ? "Edit Work" : "Tambah Work"}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Work yang disimpan langsung tersedia pada Showcase publik. Data
          prototype hanya bertahan selama aplikasi berjalan.
        </p>
      </header>

      {submitError && (
        <ErrorState message={submitError} title="Work tidak dapat disimpan" />
      )}
      {issues.length > 0 && (
        <div
          className="rounded-card border border-red-300 bg-red-50 p-4 text-sm text-red-900"
          role="alert"
        >
          <p className="font-semibold">Periksa kembali data Work:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {issues.map((issue, index) => (
              <li key={`${issue.field}-${issue.assetIndex ?? "general"}-${index}`}>
                {issue.message}
              </li>
            ))}
          </ul>
        </div>
      )}

      <form className="grid gap-6" noValidate onSubmit={handleSubmit}>
        <Card as="section">
          <h2 className="font-editorial text-heading-lg text-ink">
            Informasi Work
          </h2>
          <div className="mt-5 grid gap-5">
            <Input
              error={titleIssue}
              label="Judul Work"
              onChange={(event) => setField("title", event.target.value)}
              required
              value={form.title}
            />
            <Textarea
              hint="Opsional"
              label="Deskripsi"
              onChange={(event) => setField("description", event.target.value)}
              rows={4}
              value={form.description}
            />
          </div>
        </Card>

        <Card as="section">
          <fieldset>
            <legend className="font-editorial text-heading-lg text-ink">
              Kategori
            </legend>
            <p className="mt-1 text-sm text-muted">
              Pilih satu sampai tiga kategori bidang.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {categories.map((category) => (
                <label
                  className="flex min-h-11 items-center gap-3 rounded-field border border-border px-3 py-2 text-sm text-ink"
                  key={category.id}
                >
                  <input
                    checked={form.categoryIds.includes(category.id)}
                    disabled={
                      form.categoryIds.length >= 3 &&
                      !form.categoryIds.includes(category.id)
                    }
                    onChange={(event) =>
                      toggleCategory(category.id, event.target.checked)
                    }
                    type="checkbox"
                  />
                  {category.label}
                </label>
              ))}
            </div>
            {categoryIssue && (
              <p className="mt-3 text-sm text-red-800" role="alert">
                {categoryIssue}
              </p>
            )}
          </fieldset>
        </Card>

        <Card as="section">
          <fieldset>
            <legend className="font-editorial text-heading-lg text-ink">
              Creator
            </legend>
            <p className="mt-1 text-sm text-muted">
              Pilih satu atau beberapa Creator yang berkontribusi.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {creators.map((creator) => (
                <label
                  className="flex min-h-11 items-center gap-3 rounded-field border border-border px-3 py-2 text-sm text-ink"
                  key={creator.id}
                >
                  <input
                    checked={form.creators.some(
                      (itemCreator) => itemCreator.creatorId === creator.id,
                    )}
                    onChange={(event) =>
                      toggleCreator(creator.id, event.target.checked)
                    }
                    type="checkbox"
                  />
                  <span>
                    <span className="block font-semibold">{creator.name}</span>
                    {creator.class && (
                      <span className="block text-xs text-muted">
                        {creator.class}
                      </span>
                    )}
                  </span>
                </label>
              ))}
            </div>
            {creatorIssue && (
              <p className="mt-3 text-sm text-red-800" role="alert">
                {creatorIssue}
              </p>
            )}
          </fieldset>
        </Card>

        <Card as="section">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-editorial text-heading-lg text-ink">
                WorkAsset
              </h2>
              <p className="mt-1 text-sm text-muted">
                Minimal satu aset. Source wajib berupa URL HTTP/HTTPS yang
                valid, kecuali Text yang berisi teks biasa. Upload belum
                tersedia.
              </p>
            </div>
            <Button
              onClick={() =>
                setField("assets", [...form.assets, createAssetDraft()])
              }
              type="button"
              variant="secondary"
            >
              Tambah aset
            </Button>
          </div>

          {assetCountIssue && (
            <p className="mt-4 text-sm text-red-800" role="alert">
              {assetCountIssue}
            </p>
          )}

          {form.assets.length === 0 ? (
            <p className="mt-5 rounded-field border border-dashed border-border p-4 text-sm text-muted">
              Belum ada aset. Tambahkan minimal satu WorkAsset untuk menyimpan
              Work.
            </p>
          ) : (
            <div className="mt-5 grid gap-4">
              {form.assets.map((asset, assetIndex) => {
                const assetIssue = getAssetIssues(assetIndex);
                return (
                  <article
                    className="grid gap-4 rounded-card border border-border p-4 sm:p-5"
                    key={asset.draftKey}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-semibold text-ink">
                        Aset {assetIndex + 1}
                      </h3>
                      <Button
                        aria-label={`Hapus aset ${assetIndex + 1}`}
                        onClick={() =>
                          setField(
                            "assets",
                            form.assets.filter(
                              (itemAsset) =>
                                itemAsset.draftKey !== asset.draftKey,
                            ),
                          )
                        }
                        type="button"
                        variant="ghost"
                      >
                        Hapus aset
                      </Button>
                    </div>

                    <Input
                      label="Judul aset"
                      onChange={(event) =>
                        updateAsset(asset.draftKey, {
                          title: event.target.value,
                        })
                      }
                      value={asset.title}
                    />
                    <Select
                      label="Format"
                      onChange={(event) => {
                        const selectedFormat = assetFormats.find(
                          (option) => option.value === event.target.value,
                        )?.value;
                        if (selectedFormat) {
                          updateAsset(asset.draftKey, {
                            format: selectedFormat,
                          });
                        }
                      }}
                      value={asset.format}
                    >
                      {assetFormats.map((format) => (
                        <option key={format.value} value={format.value}>
                          {format.label}
                        </option>
                      ))}
                    </Select>

                    {asset.format === "text" ? (
                      <Textarea
                        error={assetIssue}
                        label="Isi teks"
                        onChange={(event) =>
                          updateAsset(asset.draftKey, {
                            source: event.target.value,
                          })
                        }
                        required
                        rows={5}
                        value={asset.source}
                      />
                    ) : (
                      <Input
                        error={assetIssue}
                        hint="Masukkan URL absolut yang diawali http:// atau https://."
                        label="URL source"
                        onChange={(event) =>
                          updateAsset(asset.draftKey, {
                            source: event.target.value,
                          })
                        }
                        required
                        type="url"
                        value={asset.source}
                      />
                    )}

                    <fieldset>
                      <legend className="text-sm font-semibold text-ink">
                        Roles (opsional)
                      </legend>
                      <div className="mt-2 flex flex-wrap gap-3">
                        {assetRoles.map((role) => (
                          <label
                            className="flex min-h-10 items-center gap-2 rounded-field border border-border px-3 text-sm text-ink"
                            key={role.value}
                          >
                            <input
                              checked={asset.roles.includes(role.value)}
                              onChange={(event) =>
                                updateAsset(asset.draftKey, {
                                  roles: event.target.checked
                                    ? [...asset.roles, role.value]
                                    : asset.roles.filter(
                                        (itemRole) =>
                                          itemRole !== role.value,
                                      ),
                                })
                              }
                              type="checkbox"
                            />
                            {role.label}
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  </article>
                );
              })}
            </div>
          )}
        </Card>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            className="inline-flex min-h-11 items-center font-semibold text-ink underline underline-offset-4"
            to="/admin/works"
          >
            Batal dan kembali
          </Link>
          <div className="flex flex-wrap gap-3">
            {isEdit && (
              <Button
                onClick={() => setDeleteDialogOpen(true)}
                type="button"
                variant="secondary"
              >
                Hapus Work
              </Button>
            )}
            <Button type="submit">{isEdit ? "Simpan perubahan" : "Simpan Work"}</Button>
          </div>
        </div>
      </form>

      <Modal
        description="Work akan dihapus dari repository beserta relasi Creator dan asetnya. Record Creator tetap tersimpan."
        onClose={() => setDeleteDialogOpen(false)}
        open={deleteDialogOpen}
        title="Hapus Work?"
      >
        <div className="flex justify-end gap-3">
          <Button
            onClick={() => setDeleteDialogOpen(false)}
            type="button"
            variant="secondary"
          >
            Batal
          </Button>
          <Button onClick={handleDelete} type="button">
            Hapus Work
          </Button>
        </div>
      </Modal>
    </div>
  );
}
