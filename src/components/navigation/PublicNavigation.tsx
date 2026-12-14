import { useId, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  { label: "Explore", to: "/explore" },
  { label: "Mading", to: "/mading" },
  { label: "About", to: "/about" },
];

export function PublicNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-warm-white">
      <nav
        aria-label="Main navigation"
        className="page-container flex min-h-18 items-center justify-between gap-6 py-3"
        onKeyDown={(event) => {
          if (event.key === "Escape" && menuOpen) {
            closeMenu();
            menuButtonRef.current?.focus();
          }
        }}
      >
        <Link
          aria-label="Yasiska Creative Hub home"
          className="flex min-h-11 items-center gap-3 text-ink"
          onClick={closeMenu}
          to="/"
        >
          <span className="leading-tight">
            <span className="block text-sm font-extrabold tracking-[0.12em]">
              YASISKA
            </span>
            <span className="block text-xs text-ink">Creative Hub</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <NavLink
              className="public-nav__link text-sm font-semibold text-ink"
              key={link.to}
              to={link.to}
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            className="ui-button-link"
            to="/login"
          >
            Login
          </Link>
        </div>

        <button
          aria-controls={menuOpen ? menuId : undefined}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          className="ui-menu-toggle grid size-11 place-items-center rounded-full border border-border text-ink md:hidden"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          ref={menuButtonRef}
          type="button"
        >
          <span aria-hidden="true" className="grid gap-1">
            <span className="h-px w-5 bg-current" />
            <span className="h-px w-5 bg-current" />
            <span className="h-px w-5 bg-current" />
          </span>
        </button>

        {menuOpen && (
          <div
            className="absolute inset-x-0 top-full border-b border-border bg-warm-white px-5 pb-5 pt-2 md:hidden"
            id={menuId}
          >
            <div className="mx-auto grid max-w-7xl gap-1">
              {links.map((link) => (
                <NavLink
                  className="public-nav__link flex min-h-12 items-center border-b border-border px-1 text-sm font-semibold text-ink"
                  key={link.to}
                  onClick={closeMenu}
                  to={link.to}
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                className="ui-button-link mt-3 w-fit"
                onClick={closeMenu}
                to="/login"
              >
                Login
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
