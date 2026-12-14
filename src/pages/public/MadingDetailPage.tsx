import { Link, useParams } from "react-router-dom";
import { PublicNavigation } from "../../components/navigation/PublicNavigation";
import { Badge, EmptyState } from "../../components/ui";
import {
  formatMadingDate,
  getMadingPostBySlug,
  isMadingDeadlineExpired,
} from "../../services/madingService";
import type { MadingPost } from "../../types";

type MetadataItem = {
  label: string;
  value: string;
};

function getMetadata(post: MadingPost): MetadataItem[] {
  switch (post.category) {
    case "Agenda":
      return [
        ...(post.eventDate
          ? [{ label: "Tanggal", value: formatMadingDate(post.eventDate) }]
          : []),
        ...(post.eventTime
          ? [{ label: "Waktu", value: post.eventTime }]
          : []),
        ...(post.location
          ? [{ label: "Lokasi", value: post.location }]
          : []),
      ];
    case "Kesempatan":
      return [
        ...(post.organizer
          ? [{ label: "Penyelenggara", value: post.organizer }]
          : []),
        ...(post.deadline
          ? [{ label: "Tenggat", value: formatMadingDate(post.deadline) }]
          : []),
      ];
    case "Prestasi":
      return [];
    case "Artikel":
      return post.publishedAt
        ? [{ label: "Dipublikasikan", value: formatMadingDate(post.publishedAt) }]
        : [];
  }
}

function getBodyHeading(category: MadingPost["category"]): string {
  switch (category) {
    case "Agenda":
    case "Kesempatan":
      return "Informasi";
    case "Prestasi":
      return "Pencapaian dan konteks";
    case "Artikel":
      return "Isi artikel";
  }
}

function MadingUnavailable() {
  return (
    <div className="min-h-screen bg-warm-white text-ink">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
        href="#mading-main-content"
      >
        Skip to main content
      </a>
      <PublicNavigation />
      <main
        className="page-container py-16 sm:py-24"
        id="mading-main-content"
        tabIndex={-1}
      >
        <EmptyState
          action={
            <Link
              className="ui-button-link mt-2"
              to="/mading"
            >
              Kembali ke Mading
            </Link>
          }
          description="Posting ini tidak tersedia."
          title="Postingan tidak ditemukan."
        />
      </main>
    </div>
  );
}

export function MadingDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getMadingPostBySlug(slug) : undefined;

  if (!post) {
    return <MadingUnavailable />;
  }

  const metadata = getMetadata(post);
  const expired =
    post.category === "Kesempatan" &&
    isMadingDeadlineExpired(post.deadline);
  const paragraphs = post.content
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-warm-white text-ink">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
        href="#mading-main-content"
      >
        Skip to main content
      </a>
      <PublicNavigation />
      <main id="mading-main-content" tabIndex={-1}>
        <header className="page-container py-8 sm:py-12">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-ink">
              <li>
                <Link className="underline underline-offset-4" to="/">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link className="underline underline-offset-4" to="/mading">
                  Mading
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold">
                {post.title}
              </li>
            </ol>
          </nav>

          <div className="mt-9 max-w-4xl sm:mt-12">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="neutral">{post.category}</Badge>
              {expired && <Badge variant="neutral">Kedaluwarsa</Badge>}
            </div>
            <h1 className="mt-4 break-words font-editorial text-4xl leading-tight sm:text-5xl lg:text-6xl">
              {post.title}
            </h1>
          </div>
        </header>

        <article className="page-container pb-16 sm:pb-24">
          {metadata.length > 0 && (
            <dl className="grid gap-5 border-y border-border py-6 sm:grid-cols-2 lg:grid-cols-3">
              {metadata.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-xs font-bold uppercase tracking-[0.12em] text-muted">
                    {label}
                  </dt>
                  <dd className="mt-2 text-sm font-semibold text-ink">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {post.category === "Kesempatan" && post.registrationUrl && (
            <a
              className="ui-button-link mt-6"
              href={post.registrationUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              Buka pendaftaran
            </a>
          )}

          {post.coverImage && (
            <figure className="mt-8 border border-border bg-white p-3 sm:p-5">
              <img
                alt={`Gambar pendukung: ${post.title}`}
                className="mx-auto max-h-[70vh] max-w-full object-contain"
                src={post.coverImage}
              />
            </figure>
          )}

          <section
            aria-labelledby="mading-content-title"
            className="mt-8 max-w-3xl"
          >
            <h2
              className="font-editorial text-heading-xl text-ink sm:text-3xl"
              id="mading-content-title"
            >
              {getBodyHeading(post.category)}
            </h2>
            <div className="mt-5 space-y-5 text-base leading-8 text-ink">
              {paragraphs.map((paragraph, index) => (
                <p key={`${index}-${paragraph}`}>{paragraph}</p>
              ))}
            </div>
          </section>

          <Link
            className="mt-10 inline-flex min-h-11 items-center text-sm font-bold text-ink underline underline-offset-4"
            to="/mading"
          >
            Kembali ke Mading
          </Link>
        </article>
      </main>
    </div>
  );
}
