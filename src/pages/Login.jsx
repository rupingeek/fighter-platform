import { useState } from "react";
import { Eye, EyeOff, Mail, Lock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * NOTE: Headings use "Anton" (matches the rest of the site — logo, "WHY
 * REGISTER ON BFCFIGHT", About section). Eyebrow labels use a monospace
 * font. Make sure these are loaded once globally, e.g. in your root
 * layout / index.html:
 *   <link rel="preconnect" href="https://fonts.googleapis.com" />
 *   <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
 *   <link
 *     href="https://fonts.googleapis.com/css2?family=Anton&family=JetBrains+Mono:wght@500&display=swap"
 *     rel="stylesheet"
 *   />
 * Swap the background image URL for your own fighter/gym photography.
 */

const FONT_DISPLAY = "'Anton', 'Arial Narrow', sans-serif";
const FONT_BODY = "'Inter', 'Helvetica Neue', Arial, sans-serif";
const FONT_MONO = "'JetBrains Mono', 'IBM Plex Mono', 'Courier New', monospace";

const stats = [
  { value: "240+", label: "Verified Fighters" },
  { value: "8", label: "Weight Divisions" },
  { value: "100%", label: "Verified Records" },
];

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Backend authentication will be connected by Gaurav later.
    console.log("Login submitted");
  };

  return (
    <main className="min-h-screen bg-[#0b0b0b] text-white">
      <div className="grid min-h-screen lg:grid-cols-2">

        {/* =====================================================
            LEFT — VISUAL PANEL (desktop only)
        ====================================================== */}
        <div className="relative hidden overflow-hidden lg:block">
          <img
            src="https://images.unsplash.com/flagged/photo-1574005280900-3ff489fa1f70?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Fighter training in the gym"
            className="absolute inset-0 h-full w-full object-cover grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-[#0b0b0b]/70 to-[#0b0b0b]/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b0b0b]/50 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-[#ef272f]/[0.06] mix-blend-overlay" />

          <div className="relative z-10 flex h-full flex-col justify-between p-12 xl:p-16">

            {/* Brand mark */}
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rotate-45 bg-[#ef272f]" />
              <span
                className="text-[12px] uppercase tracking-[0.32em] text-white/70"
                style={{ fontFamily: FONT_MONO }}
              >
                BFC Fight
              </span>
            </div>

            {/* Bottom copy block */}
            <div>
              <h2
                className="uppercase leading-[0.9] text-white"
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: "clamp(40px, 4.2vw, 64px)",
                  letterSpacing: "-0.005em",
                }}
              >
                ENTER THE
                <br />
                <span className="text-[#ef272f]">ARENA.</span>
              </h2>

              <p
                className="mt-6 max-w-md text-[15px] leading-[1.8] text-white/60"
                style={{ fontFamily: FONT_BODY }}
              >
                Every champion has a record. Sign in to manage yours —
                verified credentials, real achievements, one profile that
                speaks for itself.
              </p>

              <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-7">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div
                      className="text-2xl text-[#ef272f]"
                      style={{ fontFamily: FONT_DISPLAY }}
                    >
                      {stat.value}
                    </div>
                    <div
                      className="mt-1 text-[11px] uppercase tracking-[0.18em] text-white/45"
                      style={{ fontFamily: FONT_MONO }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            RIGHT — FORM PANEL
        ====================================================== */}
        <div className="relative flex items-center justify-center overflow-hidden px-6 py-16 sm:px-10 lg:px-16">

          {/* Ambient red glow, purely decorative */}
          <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#ef272f]/10 blur-[120px]" />
          <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#ef272f]/[0.06] blur-[120px]" />

          {/* Mobile-only image banner, since the split panel is hidden below lg */}
          <div className="absolute inset-x-0 top-0 h-48 overflow-hidden lg:hidden">
            <img
              src="https://images.unsplash.com/flagged/photo-1574005280900-3ff489fa1f70?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Fighter training in the gym"
              className="h-full w-full object-cover grayscale opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0b]/40 via-[#0b0b0b]/80 to-[#0b0b0b]" />
          </div>

          <div className="relative z-10 w-full max-w-[440px] pt-28 lg:pt-0">

            {/* Mobile-only brand mark */}
            <div className="mb-8 flex items-center gap-3 lg:hidden">
              <span className="h-2 w-2 rotate-45 bg-[#ef272f]" />
              <span
                className="text-[11px] uppercase tracking-[0.3em] text-white/60"
                style={{ fontFamily: FONT_MONO }}
              >
                BFC Fight
              </span>
            </div>

            {/* Heading */}
            <div className="mb-10">
              <h1
                className="uppercase leading-none text-white"
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: "clamp(36px, 4vw, 50px)",
                  letterSpacing: "-0.005em",
                }}
              >
                FIGHTER <span className="text-[#ef272f]">LOGIN</span>
              </h1>

              <p
                className="mt-4 text-white/50 text-[15px] leading-relaxed"
                style={{ fontFamily: FONT_BODY }}
              >
                Login to access your BFC Fight profile and manage your
                fighter information.
              </p>
            </div>

            {/* Card */}
            <div className="border border-white/10 bg-[#131313]/80 p-7 backdrop-blur-sm sm:p-9">

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Email / Mobile */}
                <div>
                  <label
                    htmlFor="loginIdentifier"
                    className="mb-3 block text-[13px] font-bold uppercase text-white/65"
                    style={{ fontFamily: FONT_MONO, letterSpacing: "0.08em" }}
                  >
                    Email / Mobile Number
                  </label>

                  <div className="group relative flex items-center border border-white/10 bg-[#0a0a0a] transition-colors focus-within:border-[#ef272f]">
                    <Mail
                      size={18}
                      className="pointer-events-none absolute left-4 text-white/30 transition-colors group-focus-within:text-[#ef272f]"
                    />
                    <input
                      id="loginIdentifier"
                      type="text"
                      placeholder="Enter your email or mobile number"
                      className="h-[56px] w-full bg-transparent pl-12 pr-4 text-white placeholder:text-white/25 outline-none"
                      style={{ fontFamily: FONT_BODY }}
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="password"
                    className="mb-3 block text-[13px] font-bold uppercase text-white/65"
                    style={{ fontFamily: FONT_MONO, letterSpacing: "0.08em" }}
                  >
                    Password
                  </label>

                  <div className="group relative flex items-center border border-white/10 bg-[#0a0a0a] transition-colors focus-within:border-[#ef272f]">
                    <Lock
                      size={18}
                      className="pointer-events-none absolute left-4 text-white/30 transition-colors group-focus-within:text-[#ef272f]"
                    />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      className="h-[56px] w-full bg-transparent pl-12 pr-12 text-white placeholder:text-white/25 outline-none"
                      style={{ fontFamily: FONT_BODY }}
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 text-white/35 transition-colors hover:text-white"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>

                {/* Remember + Forgot */}
                <div className="flex items-center justify-between pt-1">
                  <label
                    className="flex cursor-pointer items-center gap-2.5 text-sm text-white/45"
                    style={{ fontFamily: FONT_BODY }}
                  >
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="h-4 w-4 accent-[#ef272f]"
                    />
                    Remember me
                  </label>

                  <button
                    type="button"
                    className="text-sm text-[#ef272f] transition-colors hover:text-[#ff555c]"
                    style={{ fontFamily: FONT_BODY }}
                  >
                    Forgot Password?
                  </button>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  className="group flex h-[56px] w-full items-center justify-center gap-2 bg-[#ef272f] uppercase text-white transition-colors hover:bg-[#ff333b]"
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: "17px",
                    letterSpacing: "0.06em",
                  }}
                >
                  Login
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>
              </form>

              {/* Register */}
              <div className="mt-8 border-t border-white/10 pt-6 text-center">
                <p
                  className="text-sm text-white/40"
                  style={{ fontFamily: FONT_BODY }}
                >
                  Don't have a fighter account?
                </p>

                <Link
                  to="/register"
                  className="mt-2 inline-block text-sm uppercase text-[#ef272f] transition-colors hover:text-[#ff555c]"
                  style={{ fontFamily: FONT_DISPLAY, letterSpacing: "0.06em" }}
                >
                  Register as a Fighter
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
