import { Link } from "react-router-dom";
import { useTheme } from "../../hooks/useTheme";
import UserMenu from "./UserMenu";

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/dashboard" className="navbar__brand">
          <span className="navbar__logo" aria-hidden="true" />
          Taskflow
        </Link>

        <nav className="navbar__nav" aria-label="Main">
          <Link to="/dashboard" className="navbar__link">
            Dashboard
          </Link>
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="btn btn--icon"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
          >
            {isDark ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </button>
          <UserMenu />
        </div>
      </div>
    </header>
  );
}
