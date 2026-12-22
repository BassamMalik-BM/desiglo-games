import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import logo from "../assets/logos/desiglo-logo.webp";

const CONTACT_EMAIL = "contact@desiglo.com";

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
  "/privacy": "Privacy Policy",
  "/terms": "Terms and Conditions",
};

function Logo() {
  return (
    <Link
      to="/"
      aria-label="Desiglo Games home"
      className="inline-flex shrink-0 items-center gap-1.5 sm:gap-2.5"
    >
      <img
        src={logo}
        alt=""
        aria-hidden="true"
        className="h-7 w-auto sm:h-9 object-contain"
      />

      <span className="text-base font-semibold sm:text-lg tracking-[-0.02em]">
        Desiglo
      </span>

      <span className="hidden min-[310px]:inline rounded-md border border-(--line) bg-(--accent-soft) px-1.5 py-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-(--accent)">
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
  const { pathname, hash, key } = useLocation();
  const reducedMotion = useReducedMotion();
  const menuButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (titles[pathname]) {
      document.title = `${titles[pathname]} - Desiglo Games`;
    }
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
    // Wait for the new page to render before following a section link.
    const frame = window.requestAnimationFrame(() => {
      const target = hash ? document.getElementById(hash.slice(1)) : null;
      if (target) {
        target.scrollIntoView({ block: "start", behavior: "instant" });
        if (target.hasAttribute("tabindex")) target.focus({ preventScroll: true });
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash, key]);

  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-4 py-2 text-sm transition ${
      isActive
        ? "bg-blue-700 text-white"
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
        <div className="g-container flex h-18 items-center justify-between gap-2">
          <Logo />

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 rounded-full border border-(--line) bg-(--surface) p-1 lg:flex"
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

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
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
              ref={menuButton}
              className="grid h-10 w-10 place-items-center rounded-full border border-(--line) lg:hidden"
              onClick={() => setOpen((current) => !current)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls={open ? "mobile-navigation" : undefined}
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
              transition={{ duration: reducedMotion ? 0 : 0.18 }}
              className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-y border-(--line) bg-(--page) shadow-xl lg:hidden"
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
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.4,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <Outlet />
        </motion.div>
      </main>

      <footer className="border-t border-(--line)">
        <div className="g-container flex flex-col gap-7 py-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Logo />
            <p className="mt-3 text-sm text-(--muted)">
              For game support, email{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-(--ink) underline decoration-(--accent) underline-offset-4 [overflow-wrap:anywhere]"
              >
                {CONTACT_EMAIL}
              </a>.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-(--muted)"
          >
            {nav.map((item) => (
              <Link key={item.to} to={item.to} className="hover:text-(--ink)">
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

        <div className="g-container flex flex-col-reverse gap-5 border-t border-(--line) py-6 text-sm text-(--muted) lg:flex-row lg:items-center lg:justify-between">
          <p className="text-xs">
            &copy; {new Date().getFullYear()} Desiglo Games. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link to="/privacy" className="hover:text-(--ink)">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-(--ink)">Terms &amp; Conditions</Link>
            <Link to="/contact#data-deletion" className="hover:text-(--ink)">Account and data deletion</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
