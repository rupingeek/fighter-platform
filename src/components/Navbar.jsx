import { useEffect, useState } from "react";
import { Search, LogIn, Menu, X, Swords } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import SearchBar from "./SearchBar";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [searchOpen, setSearchOpen] = useState(false);

  const location = useLocation();

  /*
  ============================================================
  SEARCH OVERLAY — close on route change or Escape
  ============================================================
  */

  useEffect(() => {
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!searchOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSearchOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [searchOpen]);

  /*
  ============================================================
  SCROLL SPY
  ============================================================
  */

  useEffect(() => {
    // Only run homepage section tracking on homepage
    if (location.pathname !== "/") {
      return;
    }

    const handleScroll = () => {
      const scrollY = window.scrollY;

      /*
       * At the very top, HOME is always active.
       */
      if (scrollY < 120) {
        setActiveSection("home");
        return;
      }

      /*
       * Sections that exist on the homepage.
       *
       * IMPORTANT:
       * Make sure these IDs exist in Home.jsx/components.
       */
      const sections = [
        { id: "home", offset: 0 },
        { id: "fighters", offset: 0 },
        { id: "news", offset: 0 },
        { id: "about", offset: 0 },
      ];

      /*
       * Find the last section whose top has passed
       * the navbar position.
       */
      let currentSection = "home";

      sections.forEach((section) => {
        const element = document.getElementById(section.id);

        if (!element) return;

        const rect = element.getBoundingClientRect();

        /*
         * 140px gives us a comfortable detection zone
         * below the fixed navbar.
         */
        if (rect.top <= 140) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [location.pathname]);

  /*
  ============================================================
  NAVBAR BACKGROUND
  ============================================================
  */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /*
  ============================================================
  SECTION NAVIGATION
  ============================================================
  */

  const handleSectionClick = (e, id) => {
    e.preventDefault();

    setMobileOpen(false);

    /*
     * If we're not on homepage, return to homepage first.
     */
    if (location.pathname !== "/") {
      window.location.href = `/#${id}`;
      return;
    }

    const section = document.getElementById(id);

    if (!section) return;

    setActiveSection(id);

    const navbarOffset = 80;

    const elementPosition =
      section.getBoundingClientRect().top +
      window.scrollY;

    window.scrollTo({
      top: elementPosition - navbarOffset,
      behavior: "smooth",
    });
  };

  /*
  ============================================================
  HOME CLICK
  ============================================================
  */

  const handleHomeClick = () => {
    setMobileOpen(false);
    setActiveSection("home");

    if (location.pathname === "/") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  /*
  ============================================================
  ACTIVE STATE
  ============================================================
  */

  const isHomeActive =
    location.pathname === "/" &&
    activeSection === "home";

  const isFightersActive =
    location.pathname === "/fighters" ||
    (location.pathname === "/" &&
      activeSection === "fighters");

  const isNewsActive =
    location.pathname === "/" &&
    activeSection === "news";

  const isAboutActive =
    location.pathname === "/" &&
    activeSection === "about";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "bg-[#0b0b0b]/95 backdrop-blur-md shadow-lg shadow-black/40"
          : "bg-transparent"
      }`}
    >
      {/* =====================================================
          NAVBAR
      ====================================================== */}

      <div
        className={`max-w-7xl mx-auto flex items-center justify-between px-6 transition-all duration-500 ${
          scrolled ? "py-3" : "py-4"
        }`}
      >
        {/* =================================================
            LOGO
        ================================================== */}

        <Link
          to="/"
          onClick={handleHomeClick}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <span
            className="relative w-9 h-9 flex items-center justify-center bg-accent shadow-md shadow-accent/30 group-hover:scale-105 transition-all duration-300"
            style={{
              clipPath:
                "polygon(18% 0, 100% 0, 100% 82%, 82% 100%, 0 100%, 0 18%)",
            }}
          >
            <Swords
              size={18}
              className="text-white"
              strokeWidth={2.5}
            />
          </span>

          <span className="font-display text-2xl tracking-wide text-white">
            BFC<span className="text-accent">FIGHT</span>
          </span>
        </Link>

        {/* =================================================
            DESKTOP NAVIGATION
        ================================================== */}

        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase tracking-wide">

          {/* HOME */}

          <Link
            to="/"
            onClick={handleHomeClick}
            className={`relative flex items-center gap-1.5 py-2 transition group ${
              isHomeActive
                ? "text-white"
                : "text-white/70 hover:text-white"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 bg-accent transition-all duration-200 ${
                isHomeActive
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-0"
              }`}
              style={{
                clipPath:
                  "polygon(50% 0, 100% 50%, 50% 100%, 0 50%)",
              }}
            />

            HOME

            <span
              className={`absolute left-0 -bottom-0.5 h-[2px] w-full bg-accent transition-transform duration-300 origin-left ${
                isHomeActive
                  ? "scale-x-100"
                  : "scale-x-0 group-hover:scale-x-100"
              }`}
            />
          </Link>

          {/* FIGHTERS */}

          <a
            href="/#fighters"
            onClick={(e) =>
              handleSectionClick(e, "fighters")
            }
            className={`relative flex items-center gap-1.5 py-2 transition group ${
              isFightersActive
                ? "text-white"
                : "text-white/70 hover:text-white"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 bg-accent transition-all duration-200 ${
                isFightersActive
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-0"
              }`}
              style={{
                clipPath:
                  "polygon(50% 0, 100% 50%, 50% 100%, 0 50%)",
              }}
            />

            FIGHTERS

            <span
              className={`absolute left-0 -bottom-0.5 h-[2px] w-full bg-accent transition-transform duration-300 origin-left ${
                isFightersActive
                  ? "scale-x-100"
                  : "scale-x-0 group-hover:scale-x-100"
              }`}
            />
          </a>

          {/* NEWS */}

          <a
            href="/#news"
            onClick={(e) =>
              handleSectionClick(e, "news")
            }
            className={`relative flex items-center gap-1.5 py-2 transition group ${
              isNewsActive
                ? "text-white"
                : "text-white/70 hover:text-white"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 bg-accent transition-all duration-200 ${
                isNewsActive
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-0"
              }`}
              style={{
                clipPath:
                  "polygon(50% 0, 100% 50%, 50% 100%, 0 50%)",
              }}
            />

            NEWS

            <span
              className={`absolute left-0 -bottom-0.5 h-[2px] w-full bg-accent transition-transform duration-300 origin-left ${
                isNewsActive
                  ? "scale-x-100"
                  : "scale-x-0 group-hover:scale-x-100"
              }`}
            />
          </a>

          {/* ABOUT */}

          <a
            href="/#about"
            onClick={(e) =>
              handleSectionClick(e, "about")
            }
            className={`relative flex items-center gap-1.5 py-2 transition group ${
              isAboutActive
                ? "text-white"
                : "text-white/70 hover:text-white"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 bg-accent transition-all duration-200 ${
                isAboutActive
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-0"
              }`}
              style={{
                clipPath:
                  "polygon(50% 0, 100% 50%, 50% 100%, 0 50%)",
              }}
            />

            ABOUT

            <span
              className={`absolute left-0 -bottom-0.5 h-[2px] w-full bg-accent transition-transform duration-300 origin-left ${
                isAboutActive
                  ? "scale-x-100"
                  : "scale-x-0 group-hover:scale-x-100"
              }`}
            />
          </a>
        </nav>

        {/* =================================================
            RIGHT SIDE
        ================================================== */}

        <div className="hidden md:flex items-center gap-3">

          {/* SEARCH */}

          <button
            onClick={() => setSearchOpen((prev) => !prev)}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition ${
              searchOpen
                ? "bg-white/10 text-white"
                : "text-white/60 hover:text-white hover:bg-white/10"
            }`}
            aria-label={searchOpen ? "Close search" : "Search"}
            aria-expanded={searchOpen}
          >
            {searchOpen ? <X size={16} /> : <Search size={16} />}
          </button>

          {/* LOGIN */}

          <Link
            to="/login"
            className="flex items-center gap-1.5 text-sm font-semibold text-white/70 hover:text-white border border-white/15 hover:border-white/30 rounded-full pl-3.5 pr-4 py-2 transition-all"
          >
            <LogIn size={15} />
            Login
          </Link>

          {/* REGISTER */}

          <Link
            to="/register"
            className="relative overflow-hidden bg-accent text-white text-sm font-bold uppercase tracking-wide px-6 py-2.5 shadow-md shadow-accent/30 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            style={{
              clipPath:
                "polygon(8% 0, 100% 0, 92% 100%, 0 100%)",
            }}
          >
            Register
          </Link>
        </div>

        {/* MOBILE */}

        <button
          className="md:hidden w-9 h-9 flex items-center justify-center text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* =====================================================
          SEARCH OVERLAY
      ====================================================== */}

      {searchOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={() => setSearchOpen(false)}
          />

          <div className="absolute left-0 right-0 top-full z-50 shadow-2xl shadow-black/50">
            <SearchBar onResultClick={() => setSearchOpen(false)} />
          </div>
        </>
      )}

      {/* =====================================================
          MOBILE MENU
      ====================================================== */}

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? "max-h-96" : "max-h-0"
        } bg-[#0b0b0b]/95 backdrop-blur-md border-t border-white/10`}
      >
        <div className="px-6 py-4 flex flex-col gap-1 text-sm uppercase font-semibold">

          <Link
            to="/"
            onClick={handleHomeClick}
            className="py-2.5 text-white/80"
          >
            Home
          </Link>

          <a
            href="/#fighters"
            onClick={(e) =>
              handleSectionClick(e, "fighters")
            }
            className="py-2.5 text-white/80"
          >
            Fighters
          </a>

          <a
            href="/#news"
            onClick={(e) =>
              handleSectionClick(e, "news")
            }
            className="py-2.5 text-white/80"
          >
            News
          </a>

          <a
            href="/#about"
            onClick={(e) =>
              handleSectionClick(e, "about")
            }
            className="py-2.5 text-white/80"
          >
            About
          </a>

          <Link
            to="/login"
            onClick={() => setMobileOpen(false)}
            className="py-2.5 text-white/80"
          >
            Login
          </Link>

          <Link
            to="/register"
            onClick={() => setMobileOpen(false)}
            className="bg-accent text-white text-center py-3 mt-3 font-bold"
          >
            Register
          </Link>
        </div>
      </div>

      {/* =====================================================
          SCROLL ACCENT
      ====================================================== */}

      <div
        className={`absolute inset-x-0 bottom-0 h-[3px] flex flex-col gap-[2px] transition-opacity duration-500 pointer-events-none ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="h-px bg-accent" />
        <div className="h-px bg-white/15" />
        <div className="h-px bg-accent/40" />
      </div>
    </header>
  );
}