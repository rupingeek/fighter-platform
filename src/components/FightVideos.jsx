import { Play } from "lucide-react";

const videos = [
  {
    title: "Fight Night Highlights — Season Opener",
    duration: "3:42",
    img: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=800",
  },
  {
    title: "Inside the Cage: Full Bout Replay",
    duration: "12:08",
    img: "https://images.unsplash.com/photo-1595078475328-1ab05d0a6a0e?q=80&w=800",
  },
  {
    title: "Weigh-In Day: Behind the Scenes",
    duration: "5:15",
    img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=800",
  },
];

export default function FightVideos() {
  return (
    <section className="bg-ink-light py-20">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-accent text-xs font-bold uppercase tracking-widest mb-1">
          Watch
        </p>
        <h2 className="font-display text-3xl md:text-4xl mb-10">
          Fight Videos
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {videos.map((v) => (
            <button
              key={v.title}
              className="group relative h-64 overflow-hidden rounded-xl text-left"
            >
              <img
                src={v.img}
                alt={v.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-14 h-14 rounded-full bg-accent/90 flex items-center justify-center group-hover:scale-110 transition">
                  <Play size={20} className="text-white ml-1" fill="white" />
                </span>
              </span>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="font-display text-lg text-white leading-tight">
                  {v.title}
                </p>
                <span className="text-xs text-white/60">{v.duration}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
