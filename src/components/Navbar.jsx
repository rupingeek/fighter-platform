import { useEffect, useState } from "react";
import { Search, LogIn, Menu, X, ChevronDown, Swords } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const pagesDropdown = [
  "Biography", "About Gym", "Events", "The Schedule",
  "Membership", "Find Fighters", "Single Bout"
];

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Nav Item 1", to: "#" },
  { label: "Nav Item 2", to: "#" },
];

export default function Navbar() {
  const [pagesOpen, setPagesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ink/90 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/40"
          : "bg-ink/40 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center shadow-md shadow-accent/30 group-hover:scale-105 transition-transform">
            <Swords size={18} className="text-white" strokeWidth={2.5} />
          </span>
          <span className="font-display text-2xl tracking-wide text-white">
            BFC<span className="text-accent">FIGHT</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase tracking-wide">
          {navLinks.map((link) => (
            <NavLink key={link.label} to={link.to} active={location.pathname === link.to}>
              {link.label}
            </NavLink>
          ))}

          <div
            className="relative"
            onMouseEnter={() => setPagesOpen(true)}
            onMouseLeave={() => setPagesOpen(false)}
          >
            <button className="relative flex items-center gap-1 py-2 text-white/80 hover:text-white transition group">
              Pages
              <ChevronDown
                size={14}
                className={`transition-transform ${pagesOpen ? "rotate-180" : ""}`}
              />
              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-accent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
            </button>

            <div
              className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-52 bg-ink-light/95 backdrop-blur-md border border-white/10 rounded-xl shadow-2xl shadow-black/50 py-2 origin-top transition-all duration-200 ${
                pagesOpen
                  ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
              }`}
            >
              {pagesDropdown.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="block px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-white/70 hover:text-white hover:bg-accent/15 hover:pl-5 transition-all rounded-lg mx-1"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </nav>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-3">
          <button
            className="w-9 h-9 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition"
            aria-label="Search"
          >
            <Search size={17} />
          </button>
          <button className="flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white transition px-3 py-2">
            <LogIn size={16} /> Login
          </button>
          <Link
            to="/register"
            className="relative overflow-hidden bg-accent text-white text-sm font-bold uppercase px-5 py-2.5 rounded-lg shadow-md shadow-accent/30 hover:shadow-lg hover:shadow-accent/50 hover:-translate-y-0.5 transition-all duration-200"
          >
            Register
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden w-9 h-9 flex items-center justify-center text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={`transition-transform duration-300 ${mobileOpen ? "rotate-90" : ""}`}>
            {mobileOpen ? <X /> : <Menu />}
          </span>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? "max-h-96 border-t border-white/10" : "max-h-0"
        } bg-ink-light/95 backdrop-blur-md`}
      >
        <div className="px-6 py-4 flex flex-col gap-1 text-sm uppercase font-semibold">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 text-white/80 hover:text-accent transition"
            >
              {link.label}
            </Link>
          ))}
          <a href="#" className="py-2.5 text-white/80 hover:text-accent transition">Pages</a>
          <Link
            to="/register"
            onClick={() => setMobileOpen(false)}
            className="bg-accent text-white text-center py-3 mt-3 rounded-lg font-bold"
          >
            Register
          </Link>
        </div>
      </div>
    </header>
  );
}

function NavLink({ to, active, children }) {
  return (
    <Link to={to} className="relative py-2 text-white/80 hover:text-white transition group">
      {children}
      <span
        className={`absolute left-0 -bottom-0.5 h-[2px] w-full bg-accent origin-left transition-transform duration-300 ${
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        }`}
      />
    </Link>
  );
}
