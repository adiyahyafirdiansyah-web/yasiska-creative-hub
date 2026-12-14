import { Link } from "react-router-dom";
import { PublicNavigation } from "../../components/navigation/PublicNavigation";

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-warm-white text-ink">
      <PublicNavigation />
      <main className="page-container py-16 sm:py-24">
        <section className="max-w-2xl border-t border-border pt-8 sm:pt-10">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
            404 · Halaman tidak ditemukan
          </p>
          <h1 className="mt-3 font-editorial text-display leading-tight text-ink">
            Halaman ini tidak tersedia.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-ink sm:text-lg sm:leading-8">
            Periksa kembali alamat yang dibuka, atau lanjutkan menjelajahi
            karya Yasiska Creative Hub.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="ui-button-link" to="/">
              Kembali ke Homepage
            </Link>
            <Link
              className="inline-flex min-h-11 items-center py-3 text-sm font-bold text-ink underline underline-offset-4"
              to="/explore"
            >
              Buka Explore
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
