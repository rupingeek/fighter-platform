import { BadgeCheck, TrendingUp, Users } from "lucide-react";

const reasons = [
  {
    icon: BadgeCheck,
    title: "Get Verified",
    desc: "Our admin team reviews and verifies every claim — weight, wins, national titles — so your profile carries real credibility.",
  },
  {
    icon: TrendingUp,
    title: "Build Your Record",
    desc: "Your public profile page tracks your career — wins, losses, divisions — all in one place fans and promoters can find.",
  },
  {
    icon: Users,
    title: "Get Discovered",
    desc: "Gyms, promoters, and fans across the country browse verified profiles looking for the next fighter to back.",
  },
];

export default function WhyJoin() {
  return (
    <section id="why-join" className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="font-display text-3xl md:text-4xl text-center mb-12">
        WHY REGISTER ON <span className="text-accent">BFCFIGHT</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reasons.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="bg-ink-light border border-white/10 p-8 hover:border-accent hover:-translate-y-2 transition duration-300"
          >
            <div className="w-12 h-12 bg-accent/10 flex items-center justify-center mb-5">
              <Icon className="text-accent" size={24} />
            </div>
            <h3 className="font-display text-xl mb-3">{title}</h3>
            <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
