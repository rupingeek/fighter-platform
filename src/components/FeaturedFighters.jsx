import FighterCard from "./FighterCard";
import fighters from "../data/fighters";

// ---- INTEGRATION POINT (coordinate with Gaurav) ----
// Swap the `fighters` mock import for a real fetch of approved profiles
// once the backend endpoint exists (e.g. GET /api/fighters?verified=true).

export default function FeaturedFighters() {
  return (
    <section id="fighters" className="max-w-7xl mx-auto px-6 py-20">
      <p className="text-accent text-xs font-bold uppercase tracking-widest mb-1">
        Verified Roster
      </p>
      <h2 className="font-display text-3xl md:text-4xl mb-10">
        Meet The Fighters
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {fighters.map((f) => (
          <FighterCard key={f.slug} fighter={f} />
        ))}
      </div>
    </section>
  );
}