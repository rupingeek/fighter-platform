import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import FeaturedFighters from "../components/FeaturedFighters";
import FightVideos from "../components/FightVideos";
import NewsSection from "../components/NewsSection";
import StatsCounter from "../components/StatsCounter";
import WhyJoin from "../components/WhyJoin";
import AboutSection from "../components/AboutSection";

export default function Home() {
  return (
    <div>
      <Hero />
      <SearchBar />
      <FeaturedFighters />
      <FightVideos />

      {/* News Section */}
      <NewsSection />

      <StatsCounter />
      <WhyJoin />
      <AboutSection />

      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h2 className="font-display text-4xl md:text-5xl leading-tight">
          STOP FIGHTING FOR <span className="text-accent">RECOGNITION</span>.
          <br />
          START GETTING IT.
        </h2>

        <p className="text-white/60 max-w-xl mx-auto mt-4">
          Create your verified fighter profile, showcase your record, and get
          discovered by gyms, promoters, and fans nationwide.
        </p>

        <a
          href="/register"
          className="inline-block mt-8 bg-accent hover:bg-accent-dark transition text-white font-bold uppercase px-8 py-4"
        >
          Register Now
        </a>
      </section>
    </div>
  );
}