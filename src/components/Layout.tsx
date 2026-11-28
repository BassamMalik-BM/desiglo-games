import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import logo from "../assets/logos/desiglo-logo.webp";

const nav = [
  { to: "/", label: "Home" },
  { to: "/games", label: "Games" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Support" },
];

const titles: Record<string, string> = {
  "/": "Games",
  "/games": "All games",
  "/about": "About",
  "/contact": "Game Support & Privacy",
};

function Logo() {
  return (
    <Link
      to="/"
      aria-label="Desiglo Games home"
      className="inline-flex items-center gap-2.5"
    >
      <img
        src={logo}
        alt=""
        aria-hidden="true"
        className="h-9 w-auto object-contain"
      />

      <span className="text-lg font-semibold tracking-[-0.02em]">
        Desiglo
      </span>

      <span className="rounded-md border border-(--line) bg-(--accent-soft) px-1.5 py-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-(--accent)">
        Games
      </span>
    </Link>
  );
}

function ThemeToggle() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme ?? "dark",
  );

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = next;

    try {
      localStorage.setItem("desiglo-theme", next);
    } catch {
      // Keep the theme usable when browser storage is unavailable.
    }

    setTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className="grid h-10 w-10 place-items-center rounded-full border border-(--line) text-(--muted) transition hover:text-(--ink)"
    >
      {theme === "dark" ? (
        <Sun size={16} aria-hidden="true" />
      ) : (
        <Moon size={16} aria-hidden="true" />
      )}
    </button>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);

    if (titles[pathname]) {
      document.title = `${titles[pathname]} - Desiglo Games`;
    }
  }, [pathname]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-4 py-2 text-sm transition ${
      isActive
        ? "bg-(--accent) text-white"
        : "text-(--muted) hover:text-(--ink)"
    }`;

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <header
        className="sticky top-0 z-40 border-b border-(--line) backdrop-blur-xl"
        style={{
          backgroundColor:
            "color-mix(in srgb, var(--page) 80%, transparent)",
        }}
      >
        <div className="g-container flex h-18 items-center justify-between">
          <Logo />

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 rounded-full border border-(--line) bg-(--surface) p-1 md:flex"
          >
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={linkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />

            <a
              href="https://desiglo.com"
              className="hidden items-center gap-1.5 rounded-full bg-(--ink) px-4 py-2.5 text-sm font-medium text-(--page) transition hover:opacity-90 sm:inline-flex"
            >
              desiglo.com
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-(--line) md:hidden"
              onClick={() => setOpen((current) => !current)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              {open ? (
                <X size={18} aria-hidden="true" />
              ) : (
                <Menu size={18} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-(--line) md:hidden"
            >
              <div className="g-container flex flex-col gap-1 py-4">
                {nav.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    className={linkClass}
                  >
                    {item.label}
                  </NavLink>
                ))}

                <a
                  href="https://desiglo.com"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm text-(--muted)"
                >
                  desiglo.com
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.4,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <Outlet />
        </motion.div>
      </main>

      <footer className="border-t border-(--line)">
        <div className="g-container flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <Logo />

            <p className="mt-3 max-w-sm text-sm text-(--muted)">
              Small games, made with the same care as our websites.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-(--muted)"
          >
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="hover:text-(--ink)"
              >
                {item.label}
              </Link>
            ))}

            <a
              href="https://desiglo.com"
              className="inline-flex items-center gap-1 hover:text-(--ink)"
            >
              Desiglo studio
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </nav>
        </div>

        <div className="g-container flex flex-col gap-3 border-t border-(--line) py-5 text-xs text-(--muted) sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} Desiglo. All rights reserved.
          </p>

          <nav aria-label="Legal" className="flex items-center gap-3">
            <Link
              to="/privacy"
              className="transition hover:text-(--ink)"
            >
              Privacy Policy
            </Link>

            <span aria-hidden="true" className="text-(--line)">
              |
            </span>

            <Link
              to="/terms"
              className="transition hover:text-(--ink)"
            >
              Terms &amp; Conditions
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}