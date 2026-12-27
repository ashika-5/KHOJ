import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const navigation = [
  { name: "Home", path: "/", end: true },
  { name: "Browse Offer", path: "/browse-offers" },
  { name: "How It Works", path: "/how-it-works" },
  { name: "About Us", path: "/about" },
  { name: "Contact Us", path: "/contact" },
  { name: "Blogs", path: "/blogs" },
];

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-surface border-b border-border">

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">

        <div className="flex items-center justify-between h-[76px]">

          {/* Logo */}
          <Link to="/" className="shrink-0">
            <img
              src="/src/assets/logo.png"
              alt="Khoj - Best Deals, All in Nepal"
              className="w-[180px] h-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 lg:translate-x-[160px]">

            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `relative py-2 text-[14px] font-medium transition-colors duration-200
                  ${
                    isActive
                      ? "text-primary after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-primary"
                      : "text-text-primary hover:text-primary"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

          </nav>

          {/* Authentication Links */}
          <div className="hidden lg:flex items-center gap-3 pl-5 border-l border-border">

            <Link
              to="/login"
              className="flex items-center gap-2 text-sm font-medium text-text-primary hover:text-primary transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>

              Login
            </Link>

            <span className="text-text-secondary">/</span>

            <Link
              to="/register"
              className="text-sm font-medium text-text-primary hover:text-primary transition-colors"
            >
              Sign Up
            </Link>

          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-text-primary hover:text-primary"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>

        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-border py-4">

            <nav className="flex flex-col gap-1">

              {navigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 text-sm font-medium rounded-md transition-colors
                    ${
                      isActive
                        ? "bg-secondary text-primary"
                        : "text-text-primary hover:bg-secondary hover:text-primary"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}

              <div className="border-t border-border mt-2 pt-3 flex flex-col gap-1">

                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-text-primary hover:text-primary"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="mx-4 px-4 py-3 text-center text-sm font-medium text-white bg-primary hover:bg-primary-hover rounded-lg transition-colors"
                >
                  Sign Up
                </Link>

              </div>

            </nav>

          </div>
        )}

      </div>
    </header>
  );
}

export default Header;