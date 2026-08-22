import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative h-[85vh] min-h-[560px] flex items-center overflow-hidden">

      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.unsplash.com/photo-1517438322307-e67111335449?q=80&w=1920"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source
          src="https://videos.pexels.com/video-files/6296295/6296295-hd_1080_1920_25fps.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark Overlays */}
      <div className="absolute inset-0 bg-black/65" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/55" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center flex flex-col items-center">

        {/* Live Fighter Roster */}
        <div className="flex items-center gap-3 mb-7">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />

          <p
            className="text-red-500 text-xs sm:text-sm font-semibold uppercase tracking-[0.3em]"
            style={{
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Live Fighter Roster
          </p>
        </div>

        {/* Main Heading */}
        <h1
          className="text-white uppercase"
          style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: "clamp(4.5rem, 9.5vw, 9rem)",
            fontWeight: 400,
            lineHeight: "0.92",
            letterSpacing: "0.005em",
            textShadow: "0 6px 30px rgba(0, 0, 0, 0.6)",
          }}
        >
          BUILD YOUR LEGACY
        </h1>

        {/* Subtitle */}
        <p
          className="mt-8 max-w-4xl text-white/85 text-base sm:text-lg md:text-xl leading-relaxed"
          style={{
            fontFamily: "'Inter', sans-serif",
          }}
        >
          Register. Get Verified. Get Recognized.
          <span className="hidden sm:inline"> </span>
          Join the elite platform for professional combat athletes.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-5 mt-10">

          {/* Register */}
          <Link
            to="/register"
            className="
              group
              bg-red-500
              hover:bg-red-600
              transition-all
              duration-200
              text-white
              font-bold
              uppercase
              tracking-[0.1em]
              px-8
              sm:px-10
              py-4
              sm:py-5
              shadow-lg
              shadow-red-500/25
              hover:-translate-y-1
              flex
              items-center
              gap-4
            "
            style={{
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Register as a Fighter

            <span className="text-xl sm:text-2xl transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </Link>

          {/* How It Works */}
          <a
            href="#why-join"
            className="
              border
              border-white/35
              hover:border-white
              text-white
              font-bold
              uppercase
              tracking-[0.1em]
              px-8
              sm:px-10
              py-4
              sm:py-5
              transition-all
              duration-200
              hover:bg-white/10
            "
            style={{
              fontFamily: "'Inter', sans-serif",
            }}
          >
            How It Works
          </a>

        </div>
      </div>
    </section>
  );
}