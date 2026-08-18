import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const newsItems = [
  {
    id: 1,
    category: "MMA",
    tag: "MMA NEWS",
    date: "January 30, 2026",
    title: "Rising Fighters Making Their Mark on the Competition",
    img: "https://images.unsplash.com/photo-1517438322307-e67111335449?q=80&w=1200",
  },
  {
    id: 2,
    category: "MMA",
    tag: "MMA NEWS",
    date: "January 26, 2026",
    title: "The Greatest Moments in MMA History",
    img: "https://images.unsplash.com/photo-1732485139117-79cf2580961e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    category: "Boxing",
    tag: "BOXING NEWS",
    date: "January 22, 2026",
    title: "It's Official: UFC's Exclusive Deal With ESPN",
    img: "https://images.unsplash.com/photo-1583473848882-f9a5bc7fd2ee?q=80&w=1200",
  },
  {
    id: 4,
    category: "Interviews",
    tag: "INTERVIEW",
    date: "January 18, 2026",
    title: "Experienced Veterans Return for Another Run",
    img: "https://images.unsplash.com/photo-1680022548963-1d8e630a272b?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 5,
    category: "MMA",
    tag: "MMA NEWS",
    date: "January 12, 2026",
    title: "Inside the Camp: How Champions Train for Fight Week",
    img: "https://images.unsplash.com/photo-1723308763216-626e0b7363fd?q=80&w=2231&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const categories = ["All", "MMA", "Boxing", "Interviews"];

export default function NewsSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState(0);

  const filtered =
    activeCategory === "All"
      ? newsItems
      : newsItems.filter((n) => n.category === activeCategory);

  // Reset to first story whenever the category changes
  useEffect(() => {
    setActiveIndex(0);
  }, [activeCategory]);

  // Auto-rotate the featured story every 5 seconds
  useEffect(() => {
    if (filtered.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((i) => (i + 1) % filtered.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [filtered.length, activeCategory]);

  const featured = filtered[activeIndex] ?? filtered[0];
  if (!featured) return null;

  const next = () => setActiveIndex((i) => (i + 1) % filtered.length);
  const prev = () => setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);

  return (
    <section className="bg-black">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Category tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-xs font-bold uppercase px-4 py-2 transition ${
                activeCategory === cat
                  ? "bg-accent text-white"
                  : "bg-ink-light text-white/50 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Featured story */}
          <div className="lg:col-span-2 relative h-[440px] overflow-hidden group">
            <img
              key={featured.id}
              src={featured.img}
              alt={featured.title}
              className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            <div className="absolute bottom-0 p-6">
              <span className="bg-accent text-white text-xs font-bold uppercase px-2 py-1">
                {featured.tag}
              </span>
              <h3 className="font-display text-2xl md:text-3xl text-white mt-3 leading-tight max-w-lg">
                {featured.title}
              </h3>
              <p className="text-xs text-white/60 mt-2">{featured.date}</p>
            </div>

            {/* Arrows (visible on hover) */}
            <button
              onClick={prev}
              aria-label="Previous story"
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-accent text-white p-2 transition opacity-0 group-hover:opacity-100"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              aria-label="Next story"
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-accent text-white p-2 transition opacity-0 group-hover:opacity-100"
            >
              <ChevronRight size={20} />
            </button>

            {/* Dot indicators */}
            <div className="absolute bottom-4 right-4 flex gap-2">
              {filtered.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Go to story ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    i === activeIndex ? "bg-accent w-6" : "bg-white/40 w-2"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Latest news sidebar */}
          <div className="flex flex-col">
            <h4 className="font-display text-lg text-white/80 mb-4 tracking-wide">
              LATEST NEWS
            </h4>
            <div className="flex flex-col divide-y divide-white/10">
              {filtered.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => setActiveIndex(i)}
                  className={`flex gap-3 py-3 text-left transition ${
                    i === activeIndex ? "opacity-100" : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-16 h-16 object-cover flex-shrink-0"
                  />
                  <div>
                    <span
                      className={`text-[10px] font-bold uppercase ${
                        i === activeIndex ? "text-accent" : "text-white/40"
                      }`}
                    >
                      {item.tag}
                    </span>
                    <p className="text-sm font-semibold leading-snug mt-1">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-white/40 mt-1">{item.date}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
