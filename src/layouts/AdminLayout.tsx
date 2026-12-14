import { Link, NavLink, Outlet } from "react-router-dom";

const navigationItems = [
  { label: "Dashboard", to: "/admin", end: true },
  { label: "Works", to: "/admin/works", end: false },
  { label: "Creators", to: "/admin/creators", end: false },
];

function getNavigationClasses(isActive: boolean, mobile = false) {
  const base = mobile
    ? "flex min-h-11 items-center justify-center rounded-field px-2 text-sm font-semibold transition-colors"
    : "flex min-h-11 items-center rounded-field px-3 text-sm font-semibold transition-colors";

  return `${base} ${
    isActive
      ? "bg-orange-light/40 text-ink"
      : "text-muted hover:bg-white hover:text-ink"
  }`;
}

export function AdminLayout() {
  return (
    <div className="min-h-screen bg-warm-white md:flex">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-white px-5 py-6 md:flex">
        <Link aria-label="Yasiska Creative Hub Admin" className="text-ink" to="/admin">
          <span className="block text-sm font-extrabold tracking-[0.12em]">
            YASISKA
          </span>
          <span className="block text-xs text-muted">Creative Hub</span>
        </Link>

        <p className="mt-10 px-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
          Admin workspace
        </p>
        <nav aria-label="Admin navigation" className="mt-3 grid gap-1">
          {navigationItems.map((item) => (
            <NavLink
              className={({ isActive }) => getNavigationClasses(isActive)}
              end={item.end}
              key={item.to}
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto rounded-card border border-border bg-warm-white p-4">
          <p className="text-sm font-semibold text-ink">Admin</p>
          <p className="mt-1 text-xs text-muted">Prototype workspace</p>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="border-b border-border bg-white">
          <div className="flex min-h-16 items-center justify-between gap-4 px-5 sm:px-8">
            <div className="md:hidden">
              <Link aria-label="Yasiska Creative Hub Admin" className="text-ink" to="/admin">
                <span className="block text-sm font-extrabold tracking-[0.12em]">
                  YASISKA
                </span>
                <span className="block text-xs text-muted">Creative Hub</span>
              </Link>
            </div>
            <p className="hidden text-sm font-semibold text-ink md:block">
              Admin workspace
            </p>
            <span className="rounded-full border border-border px-3 py-1 text-sm font-semibold text-ink">
              Admin
            </span>
          </div>
          <nav
            aria-label="Admin navigation"
            className="grid grid-cols-3 gap-1 border-t border-border px-3 py-2 md:hidden"
          >
            {navigationItems.map((item) => (
              <NavLink
                className={({ isActive }) =>
                  getNavigationClasses(isActive, true)
                }
                end={item.end}
                key={item.to}
                to={item.to}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </header>

        <main
          className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 sm:py-10"
          id="admin-main-content"
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
