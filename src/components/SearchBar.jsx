import { useEffect, useRef, useState } from "react";
import { Search, BadgeCheck } from "lucide-react";
import { Link } from "react-router-dom";
import fighters from "../data/fighters";

// ---- INTEGRATION POINT (coordinate with Gaurav) ----
// Currently filters the local `fighters` mock array on every keystroke.
// Once the backend exposes a search endpoint (e.g. GET /api/fighters?q=),
// swap the local filter below for a debounced fetch call.

export default function SearchBar({ onResultClick } = {}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  // Autofocus when this is mounted fresh (e.g. opened from the navbar).
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const results =
    query.trim().length === 0
      ? []
      : fighters.filter((f) => {
          const q = query.toLowerCase();
          return (
            f.name.toLowerCase().includes(q) ||
            f.alias.toLowerCase().includes(q) ||
            f.city.toLowerCase().includes(q) ||
            f.division.toLowerCase().includes(q)
          );
        });

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <section className="bg-ink border-b border-white/10">
      <div className="max-w-2xl mx-auto px-6 py-8">
        <div ref={containerRef} className="relative">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
            />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setOpen(true);
              }}
              onFocus={() => setOpen(true)}
              placeholder="Search fighters by name, city, or division..."
              className="w-full bg-ink-light border border-white/10 focus:border-accent outline-none text-white placeholder:text-white/30 pl-12 pr-4 py-3.5 rounded-lg transition"
            />
          </div>

          {open && query.trim().length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-ink-light border border-white/10 rounded-lg shadow-2xl shadow-black/50 overflow-hidden z-40">
              {results.length > 0 ? (
                results.map((f) => (
                  <Link
                    key={f.slug}
                    to={`/mma/${f.slug}`}
                    onClick={() => {
                      setOpen(false);
                      onResultClick?.();
                    }}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition border-b border-white/5 last:border-0"
                  >
                    <img
                      src={f.photo}
                      alt={f.name}
                      className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white flex items-center gap-1.5 truncate">
                        {f.name}
                        {f.verified && (
                          <BadgeCheck size={13} className="text-accent flex-shrink-0" />
                        )}
                      </p>
                      <p className="text-xs text-white/40 truncate">
                        {f.division} · {f.city}, {f.state}
                      </p>
                    </div>
                  </Link>
                ))
              ) : (
                <p className="px-4 py-4 text-sm text-white/40 text-center">
                  No fighters found matching "{query}"
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}