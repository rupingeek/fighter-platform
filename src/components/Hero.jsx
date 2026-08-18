const newsItems = [
  {
    tag: "MMA NEWS",
    date: "January 30, 2026",
    title: "Bellator Preview Show With James Gallagher",
    img: "https://images.unsplash.com/photo-1517438322307-e67111335449?q=80&w=1200",
  },
  {
    tag: "MMA NEWS",
    date: "January 26, 2026",
    title: "The Dirtiest Moments in MMA History",
    img: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1200",
  },
  {
    tag: "MMA NEWS",
    date: "January 22, 2026",
    title: "It's Official: UFC's Exclusive Deal With ESPN",
    img: "https://images.unsplash.com/photo-1583473848882-f9a5bc7fd2ee?q=80&w=1200",
  },
];

export default function Hero() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-[2px] bg-black">
      {newsItems.map((item, i) => (
        <div key={i} className="relative h-[380px] overflow-hidden group">
          <img
            src={item.img}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
          <div className="absolute bottom-0 p-5">
            <span className="bg-accent text-white text-xs font-bold uppercase px-2 py-1">
              {item.tag}
            </span>
            <h3 className="font-display text-xl text-white mt-3 leading-tight">
              {item.title}
            </h3>
            <p className="text-xs text-white/60 mt-2">{item.date}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
