import { BadgeCheck, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

// Expects a fighter object shaped like:
// {
//   slug, name, alias, photo, division, weight,
//   city, state, wins, losses, verified
// }
export default function FighterCard({ fighter }) {
  const {
    slug,
    name,
    alias,
    photo,
    division,
    weight,
    city,
    state,
    wins,
    losses,
    verified = true,
  } = fighter;

  return (
    <Link
      to={`/mma/${slug}`}
      className="group relative block bg-ink-light border border-white/10 hover:border-accent overflow-hidden transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={photo}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-light via-ink-light/10 to-transparent" />

        {verified && (
          <span className="absolute top-3 right-3 flex items-center gap-1 bg-accent text-white text-[10px] font-bold uppercase px-2 py-1 rounded-full">
            <BadgeCheck size={12} /> Verified
          </span>
        )}

        <div className="absolute bottom-3 left-4 right-4">
          <p className="font-display text-2xl text-white leading-tight">{name}</p>
          {alias && <p className="text-accent text-xs font-semibold uppercase">"{alias}"</p>}
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between text-xs text-white/50 mb-3">
          <span className="flex items-center gap-1">
            <MapPin size={12} /> {city}, {state}
          </span>
          <span className="font-semibold text-white/70">{division}</span>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-3">
          <div className="text-center flex-1">
            <p className="font-display text-lg text-white">{weight}kg</p>
            <p className="text-[10px] uppercase text-white/40">Weight</p>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="text-center flex-1">
            <p className="font-display text-lg text-accent">{wins}</p>
            <p className="text-[10px] uppercase text-white/40">Wins</p>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="text-center flex-1">
            <p className="font-display text-lg text-white/60">{losses}</p>
            <p className="text-[10px] uppercase text-white/40">Losses</p>
          </div>
        </div>
      </div>
    </Link>
  );
}
