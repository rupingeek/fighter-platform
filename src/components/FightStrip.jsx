import { Calendar, ChevronRight } from "lucide-react";

const fights = [
  {
    date: "February 18, 2026",
    division: "Super Final Featherweight",
    fighterA: "Alt Jandro",
    fighterB: "Guillermo",
  },
  {
    date: "November 30, 2026",
    division: "Super Final Middleweight Division",
    fighterA: "Guillermo",
    fighterB: "Kozak",
  },
  {
    date: "February 21, 2026",
    division: "1/4 Super Final Middleweight",
    fighterA: "Santos",
    fighterB: "Vasyl",
  },
];

export default function FightStrip() {
  return (
    <section className="bg-panel py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
          <div>
            <p className="text-accent text-xs font-bold uppercase tracking-widest mb-1">
              Fight Calendar
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-ink">
              Upcoming Fights
            </h2>
          </div>
          <a
            href="#"
            className="hidden sm:flex items-center gap-1 text-xs font-bold uppercase text-ink/60 hover:text-accent transition"
          >
            View Schedule <ChevronRight size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {fights.map((f, i) => (
            <div
              key={i}
              className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-black/5"
            >
              <div className="flex items-center gap-2 text-ink/50 text-xs font-semibold uppercase mb-4">
                <Calendar size={14} className="text-accent" />
                {f.date}
              </div>

              <p className="text-[11px] font-bold uppercase tracking-wide text-accent mb-3">
                {f.division}
              </p>

              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-lg text-ink leading-tight">
                  {f.fighterA}
                </span>
                <span className="w-8 h-8 rounded-full bg-ink text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                  VS
                </span>
                <span className="font-display text-lg text-ink leading-tight text-right">
                  {f.fighterB}
                </span>
              </div>

              <div className="mt-5 pt-4 border-t border-black/5 flex items-center justify-between text-xs font-bold uppercase text-ink/40 group-hover:text-accent transition">
                View Matchup
                <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
