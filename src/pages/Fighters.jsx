import fighters from "../data/fighters";
import FighterCard from "../components/FighterCard";

export default function Fighters() {
  return (
    <main className="min-h-screen bg-ink text-white pt-28 pb-20">

      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-6 mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-2 h-2 bg-accent rounded-full" />

          <p className="text-accent text-xs font-bold uppercase tracking-[0.25em]">
            BFC Fight
          </p>
        </div>

        <h1 className="font-display text-5xl md:text-6xl uppercase leading-none">
          Fighters
        </h1>

        <p className="mt-4 max-w-2xl text-white/60">
          Explore verified fighters registered on the BFC Fight platform.
          Discover their records, divisions, achievements, and profiles.
        </p>
      </section>

      {/* Fighter Grid */}
      <section className="max-w-7xl mx-auto px-6">
        {fighters.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {fighters.map((fighter) => (
              <FighterCard
                key={fighter.slug}
                fighter={fighter}
              />
            ))}
          </div>
        ) : (
          <div className="border border-white/10 bg-ink-light p-12 text-center">
            <h2 className="font-display text-2xl uppercase text-white">
              No Fighters Found
            </h2>

            <p className="mt-2 text-white/50">
              There are currently no verified fighters available.
            </p>
          </div>
        )}
      </section>

    </main>
  );
}