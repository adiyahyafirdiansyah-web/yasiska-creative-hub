import { Link } from "react-router-dom";
import { WorkCard } from "../../components/gallery/WorkCard";
import { PublicNavigation } from "../../components/navigation/PublicNavigation";
import { Badge } from "../../components/ui";
import { getPublishedMadingPosts } from "../../services/madingService";
import {
  getNewestPublicWorks,
  getWorkCategories,
} from "../../services/workService";

const recentMadingPosts = getPublishedMadingPosts().slice(0, 3);
const disciplines = getWorkCategories();

const publicationDate = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

function HeroComposition() {
  return (
    <div className="relative mx-auto w-full max-w-[540px]">
      <svg
        aria-labelledby="hero-composition-title hero-composition-description"
        className="h-auto w-full"
        role="img"
        viewBox="0 0 540 500"
      >
        <title id="hero-composition-title">A study in grids and form</title>
        <desc id="hero-composition-description">
          An abstract design sheet with a grid, typography, and warm orange
          geometric shapes.
        </desc>
        <defs>
          <pattern
            height="24"
            id="composition-grid"
            patternUnits="userSpaceOnUse"
            width="24"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="#EAE7E2"
              strokeWidth="1"
            />
          </pattern>
          <linearGradient id="composition-glow" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#F4C39E" stopOpacity=".55" />
            <stop offset="1" stopColor="#F4C39E" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect fill="#F8F7F4" height="500" rx="8" width="540" />
        <circle cx="414" cy="106" fill="url(#composition-glow)" r="100" />
        <rect
          fill="#FFFFFF"
          height="424"
          rx="4"
          stroke="#EAE7E2"
          width="456"
          x="42"
          y="38"
        />
        <rect
          fill="url(#composition-grid)"
          height="348"
          width="380"
          x="80"
          y="76"
        />
        <path
          d="M80 302H268V424H80Z"
          fill="#292929"
        />
        <path d="M292 76H460V244H292Z" fill="#E99A61" />
        <circle cx="376" cy="328" fill="#F4C39E" r="84" />
        <path d="M292 292H460V424H292Z" fill="#F8F7F4" />
        <path d="M292 292H460V424H292Z" fill="none" stroke="#EAE7E2" />
        <text
          fill="#77736F"
          fontFamily="Manrope Variable, sans-serif"
          fontSize="10"
          fontWeight="700"
          letterSpacing="2"
          x="80"
          y="104"
        >
          PROCESS / 01
        </text>
        <text
          fill="#FFFFFF"
          fontFamily="Georgia, serif"
          fontSize="54"
          fontWeight="700"
          letterSpacing="-3"
          x="98"
          y="380"
        >
          IDEA
        </text>
        <text
          fill="#292929"
          fontFamily="Manrope Variable, sans-serif"
          fontSize="10"
          fontWeight="700"
          letterSpacing="2"
          x="310"
          y="324"
        >
          FORM / 02
        </text>
        <path
          d="M310 344H438M310 354H410M310 364H426"
          stroke="#77736F"
          strokeWidth="2"
        />
        <path
          d="M80 450H460"
          stroke="#EAE7E2"
          strokeWidth="1"
        />
        <text
          fill="#77736F"
          fontFamily="Manrope Variable, sans-serif"
          fontSize="9"
          fontWeight="600"
          letterSpacing="1.5"
          x="80"
          y="468"
        >
          A STUDY IN GRIDS, TYPE &amp; RELATIONSHIPS
        </text>
      </svg>
    </div>
  );
}

export function HomePage() {
  const selectedWorks = getNewestPublicWorks().slice(0, 3);

  return (
    <div className="min-h-screen bg-warm-white text-ink">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
        href="#main-content"
      >
        Skip to main content
      </a>
      <PublicNavigation />
      <main id="main-content" tabIndex={-1}>
        <section className="ambient-mosaic ambient-mosaic--subtle page-container grid min-h-[min(760px,calc(100vh-72px))] items-center gap-10 py-16 lg:min-h-[620px] lg:grid-cols-[1.3fr_0.7fr] lg:gap-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-ink">
              A creative space for DKV
            </p>
            <h1 className="mt-5 font-editorial text-display leading-tight text-ink">
              A space for ideas to take shape.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-ink sm:text-lg sm:leading-8">
              Ruang eksplorasi visual, proses kreatif, dan karya siswa Desain
              Komunikasi Visual SMK Yasiska.
            </p>
            <Link
              className="ui-button-link ui-button-link--large mt-8"
              to="/explore"
            >
              Explore works{" "}
              <span aria-hidden="true" className="ui-button-link__icon ml-2">
                ↗
              </span>
            </Link>
          </div>
          <HeroComposition />
        </section>

        <section aria-labelledby="selected-works-title" className="bg-white py-16 sm:py-20">
          <div className="page-container">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
                  Made by students
                </p>
                <h2
                  className="mt-2 font-editorial text-heading-xl text-ink sm:text-4xl"
                  id="selected-works-title"
                >
                  Selected works
                </h2>
              </div>
              <Link
                className="min-h-11 py-2 text-sm font-bold text-ink underline decoration-border underline-offset-4 hover:decoration-ink"
                to="/explore"
              >
                View all works <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {selectedWorks.map((item) => (
                <WorkCard
                  item={item}
                  key={item.work.id}
                  titleAs="h3"
                />
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="disciplines-title" className="py-16 sm:py-20">
          <div className="page-container grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink">
                Ways of making
              </p>
              <h2
                className="mt-2 font-editorial text-heading-xl text-ink sm:text-4xl"
                id="disciplines-title"
              >
                Creative disciplines
              </h2>
            </div>
            <ul className="grid list-none grid-cols-1 gap-x-10 p-0 sm:grid-cols-2">
              {disciplines.map((discipline, index) => (
                <li
                  className="flex min-h-14 items-center gap-4 border-t border-border py-3"
                  key={discipline.id}
                >
                  <span className="text-xs font-semibold text-ink">
                    0{index + 1}
                  </span>
                  <span className="text-base font-semibold text-ink">
                    {discipline.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="mading-title" className="bg-white py-16 sm:py-20">
          <div className="page-container">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
                  Notes from the department
                </p>
                <h2
                  className="mt-2 font-editorial text-heading-xl text-ink sm:text-4xl"
                  id="mading-title"
                >
                  From the Mading
                </h2>
              </div>
              <Link
                className="min-h-11 py-2 text-sm font-bold text-ink underline decoration-border underline-offset-4 hover:decoration-ink"
                to="/mading"
              >
                Visit Mading <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <ul className="list-none p-0">
              {recentMadingPosts.map((post) => (
                <li
                  className="grid gap-2 border-t border-border py-5 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6"
                  key={post.id}
                >
                  <div>
                    <Badge variant="neutral">{post.category}</Badge>
                    <h3 className="mt-2 text-base font-bold text-ink sm:text-lg">
                      {post.title}
                    </h3>
                  </div>
                  <time
                    className="text-sm text-muted"
                    dateTime={post.publishedAt}
                  >
                    {post.publishedAt
                      ? publicationDate.format(new Date(post.publishedAt))
                      : ""}
                  </time>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-warm-white py-12 sm:py-16">
        <div className="page-container grid gap-10 sm:grid-cols-[1fr_auto]">
          <div className="max-w-md">
            <Link
              className="font-extrabold tracking-[0.12em] text-ink"
              to="/"
            >
              YASISKA
            </Link>
            <p className="mt-3 text-sm leading-6 text-ink">
              Ruang eksplorasi visual, proses kreatif, dan karya siswa Desain
              Komunikasi Visual SMK Yasiska.
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <ul className="flex list-none flex-wrap gap-x-6 gap-y-3 p-0 text-sm font-semibold text-ink">
              <li><Link className="hover:text-ink" to="/explore">Explore</Link></li>
              <li><Link className="hover:text-ink" to="/mading">Mading</Link></li>
              <li><Link className="hover:text-ink" to="/about">About</Link></li>
              <li><Link className="hover:text-ink" to="/login">Login</Link></li>
            </ul>
          </nav>
          <p className="border-t border-border pt-5 text-xs text-ink sm:col-span-2">
            © {new Date().getFullYear()} Yasiska Creative Hub · Prototype Demo
          </p>
        </div>
      </footer>
    </div>
  );
}
