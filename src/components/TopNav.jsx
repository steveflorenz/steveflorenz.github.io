import useActiveSection from "../hooks/useActiveSection";
import useTheme from "../hooks/useTheme";
import { brand, navItems } from "../data/content";
import { scrollToCard } from "../utils/scroll";

export default function TopNav() {
  const active = useActiveSection();
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  const goHome = (e) => {
    e.preventDefault();
    scrollToCard("hero");
  };

  return (
    <header className="top-nav" role="banner">
      <a
        href="#hero"
        className="brand-mark"
        aria-label="Back to top"
        onClick={goHome}
      >
        {brand}
      </a>

      <nav className="top-nav-links" aria-label="Primary sections">
        {navItems.map((item) => (
          <a
            key={item.key}
            href={`#${item.target}`}
            className={`nav-link ${active === item.key ? "is-active" : ""}`}
            aria-current={active === item.key ? "true" : undefined}
            onClick={(e) => {
              e.preventDefault();
              scrollToCard(item.target);
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <button
        type="button"
        className={`theme-toggle ${isDark ? "is-dark" : ""}`}
        onClick={toggle}
        aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
        title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      >
        <svg
          className="theme-icon theme-icon--moon"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
        <svg
          className="theme-icon theme-icon--sun"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      </button>
    </header>
  );
}
