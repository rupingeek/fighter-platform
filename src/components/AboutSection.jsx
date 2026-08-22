import { ArrowUpRight, CheckCircle2 } from "lucide-react";

/**
 * NOTE: This section uses "Anton" for headings, matching the display font
 * used elsewhere in the app (e.g. "WHY REGISTER ON BFCFIGHT", the logo).
 * Make sure it's loaded once globally, e.g. in your root layout / index.html:
 *   <link rel="preconnect" href="https://fonts.googleapis.com" />
 *   <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
 *   <link
 *     href="https://fonts.googleapis.com/css2?family=Anton&display=swap"
 *     rel="stylesheet"
 *   />
 * If it's already loaded elsewhere in your project, you can ignore this.
 */

const processItems = [
  {
    number: "01",
    title: "CREATE PROFILE",
    description:
      "Establish your professional identity, weight class, and fighter details.",
  },
  {
    number: "02",
    title: "CREDENTIALS",
    description:
      "Submit your official credentials, certificates, and supporting proof.",
  },
  {
    number: "03",
    title: "ACHIEVEMENTS",
    description:
      "Build your record with competition titles, placements, and fight history.",
  },
  {
    number: "04",
    title: "ADMIN VERIFICATION",
    description:
      "Your submitted information is reviewed and verified before publication.",
    verified: true,
  },
  {
    number: "05",
    title: "PUBLIC PROFILE",
    description:
      "Receive your dedicated BFC Fight profile once your application is approved.",
  },
  {
    number: "06",
    title: "MAINTAIN YOUR RECORD",
    description:
      "Keep your fighter profile, weight, records, and achievements up to date.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#080808] text-white"
    >
      {/* Top hairline, matches the border under the navbar */}
      <div className="h-px w-full bg-white/[0.08]" />

      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 md:py-28 lg:px-14">

        {/* =====================================================
            SECTION LABEL
        ====================================================== */}
        <div className="mb-16 flex items-center gap-3 md:mb-20">
          <span className="h-2.5 w-2.5 rotate-45 bg-[#ef272f]" />
          <span
            className="text-[12px] uppercase tracking-[0.32em] text-white/70"
            style={{
              fontFamily:
                "'JetBrains Mono', 'IBM Plex Mono', 'Courier New', monospace",
            }}
          >
            About BFC Fight
          </span>
          <span className="h-px w-14 bg-[#ef272f]/40" />
        </div>

        {/* =====================================================
            MAIN GRID: copy + image  |  divider + process list
        ====================================================== */}
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-0">

          {/* -------------------- LEFT: heading, copy, image -------------------- */}
          <div className="lg:pr-16">

          <h2
  className="uppercase leading-[0.9] whitespace-nowrap"
  style={{
    fontFamily: "'Anton', 'Arial Narrow', sans-serif",
    fontSize: "clamp(42px, 5vw, 72px)",
    fontWeight: 400,
    letterSpacing: "-0.005em",
  }}
>
  <span className="text-white">BUILT FOR </span>
  <span className="text-[#ef272f]">FIGHTERS.</span>
</h2>

            <p
              className="mt-8 max-w-[520px] text-[17px] leading-[1.85] text-white/70"
              style={{
                fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
              }}
            >
              BFC Fight is the premier professional platform dedicated to
              combat athletes. We provide the infrastructure needed to
              register, secure verification, and build indisputable records.
              In a sport defined by truth in the cage, your credentials
              demand the same clarity.
            </p>

            {/* Image */}
            <div className="group relative mt-10 overflow-hidden border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1645458314292-af7e370a9b52?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Combat athlete training"
                className="h-[280px] w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-[70%] md:h-[320px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#ef272f] transition-all duration-700 group-hover:w-full" />

              <div className="absolute bottom-5 left-6 flex items-center gap-3">
                <span className="h-2 w-2 rotate-45 bg-[#ef272f]" />
                <span
                  className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/80"
                  style={{
                    fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
                  }}
                >
                  Built Through Discipline
                </span>
              </div>

              <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center border border-white/30 bg-black/30 backdrop-blur-sm transition duration-300 group-hover:border-[#ef272f] group-hover:bg-[#ef272f]">
                <ArrowUpRight size={17} className="text-white" />
              </div>
            </div>
          </div>

          {/* -------------------- RIGHT: divider + process list -------------------- */}
          <div className="relative mt-4 lg:mt-0 lg:pl-16">

            {/* Vertical red divider, same treatment as the reference design */}
            <div className="absolute left-0 top-0 hidden h-full w-px bg-[#ef272f] lg:block" />

            <p
              className="mb-10 max-w-[480px] text-sm uppercase tracking-[0.2em] text-white/40"
              style={{
                fontFamily:
                  "'JetBrains Mono', 'IBM Plex Mono', 'Courier New', monospace",
              }}
            >
              How it works
            </p>

            <div className="divide-y divide-white/[0.08]">
              {processItems.map((item) => (
                <div
                  key={item.number}
                  className="group relative flex items-start gap-6 py-6 transition-colors duration-300"
                >
                  <span
                    className="mt-1 shrink-0 text-[13px] font-bold tracking-[0.15em] text-[#ef272f]"
                    style={{
                      fontFamily:
                        "'JetBrains Mono', 'IBM Plex Mono', 'Courier New', monospace",
                    }}
                  >
                    {item.number}
                  </span>

                  <div>
                    <div className="flex items-center gap-2">
                      <h3
                        className="text-[18px] uppercase text-white transition-colors duration-300 group-hover:text-[#ef272f]"
                        style={{
                          fontFamily: "'Anton', 'Arial Narrow', sans-serif",
                          fontWeight: 400,
                          letterSpacing: "0.01em",
                        }}
                      >
                        {item.title}
                      </h3>
                      {item.verified && (
                        <CheckCircle2
                          size={15}
                          className="text-[#ef272f]"
                          strokeWidth={2}
                        />
                      )}
                    </div>
                    <p
                      className="mt-1.5 max-w-[380px] text-sm leading-6 text-white/45"
                      style={{
                        fontFamily:
                          "'Inter', 'Helvetica Neue', Arial, sans-serif",
                      }}
                    >
                      {item.description}
                    </p>
                  </div>

                  <span className="absolute bottom-0 left-0 h-px w-0 bg-[#ef272f] transition-all duration-500 group-hover:w-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          CLOSING STATEMENT
      ====================================================== */}
      <div className="border-t border-white/[0.06] px-6 py-16 text-center md:px-10 md:py-20 lg:px-14">
        <h2
          className="mx-auto uppercase text-white/[0.12]"
          style={{
            fontFamily: "'Anton', 'Arial Narrow', sans-serif",
            fontWeight: 400,
            fontSize: "clamp(28px, 5.1vw, 68px)",
            letterSpacing: "-0.01em",
            lineHeight: 1,
          }}
        >
          Your Record. Your Journey. Your Legacy.
        </h2>
      </div>
    </section>
  );
}
