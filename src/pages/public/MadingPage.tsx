import { Link, useSearchParams } from "react-router-dom";
import { MadingPostCard } from "../../components/mading/MadingPostCard";
import { PublicNavigation } from "../../components/navigation/PublicNavigation";
import { EmptyState } from "../../components/ui";
import {
  getLatestMadingPostsPerCategory,
  getMadingCategoryFromSlug,
  getMadingCategorySlug,
  getMadingPostsByCategory,
} from "../../services/madingService";
import type { MadingCategory, MadingPost } from "../../types";

type MadingCategorySectionProps = {
  category: MadingCategory;
  posts: MadingPost[];
  archive?: boolean;
};

function MadingCategorySection({
  archive = false,
  category,
  posts,
}: MadingCategorySectionProps) {
  const headingId = `mading-category-${getMadingCategorySlug(category)}`;

  return (
    <section
      aria-labelledby={headingId}
      className="page-container py-10 sm:py-12"
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
            {archive ? "Arsip kategori" : "Rubrik"}
          </p>
          <h2
            className="mt-2 font-editorial text-heading-xl text-ink sm:text-4xl"
            id={headingId}
          >
            {category}
          </h2>
        </div>
        {archive ? (
          <Link
            className="min-h-11 py-2 text-sm font-bold text-ink underline underline-offset-4"
            to="/mading"
          >
            Lihat semua kategori
          </Link>
        ) : (
          <Link
            aria-label={`Lihat semua posting kategori ${category}`}
            className="min-h-11 py-2 text-sm font-bold text-ink underline underline-offset-4"
            to={`/mading?category=${getMadingCategorySlug(category)}`}
          >
            Lihat semua
          </Link>
        )}
      </div>

      {posts.length > 0 ? (
        <div>
          {posts.map((post) => (
            <MadingPostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="border-t border-border py-6">
          <EmptyState
            description="Posting yang dipublikasikan akan muncul di sini."
            title={`Belum ada posting ${category.toLowerCase()}.`}
          />
        </div>
      )}
    </section>
  );
}

export function MadingPage() {
  const [searchParams] = useSearchParams();
  const categorySlug = searchParams.get("category");
  const selectedCategory = categorySlug
    ? getMadingCategoryFromSlug(categorySlug)
    : undefined;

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
        <header className="page-container py-12 sm:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
            Catatan Departemen DKV
          </p>
          <h1 className="mt-3 font-editorial text-display leading-tight text-ink">
            Mading Digital
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-ink sm:text-lg sm:leading-8">
            Agenda, kesempatan, prestasi, dan cerita dari ruang kreatif DKV
            SMK Yasiska.
          </p>
        </header>

        {categorySlug === null ? (
          <div className="divide-y divide-border bg-white">
            {getLatestMadingPostsPerCategory(3).map(({ category, posts }) => (
              <MadingCategorySection
                category={category}
                key={category}
                posts={posts}
              />
            ))}
          </div>
        ) : selectedCategory ? (
          <MadingCategorySection
            archive
            category={selectedCategory}
            posts={getMadingPostsByCategory(selectedCategory)}
          />
        ) : (
          <section className="page-container py-10 sm:py-12">
            <EmptyState
              action={
                <Link
                  className="ui-button-link mt-2"
                  to="/mading"
                >
                  Kembali ke Mading
                </Link>
              }
              description="Pilih salah satu kategori untuk melihat posting yang tersedia."
              title="Kategori tidak ditemukan."
            />
          </section>
        )}
      </main>
    </div>
  );
}
