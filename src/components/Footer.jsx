export default function Footer() {
  return (
    <footer className="bg-ink-light border-t border-white/10 mt-16 py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-6">
        <div>
          <h2 className="font-display text-xl">
            BFC<span className="text-accent">FIGHT</span>
          </h2>
          <p className="text-white/50 text-sm mt-2 max-w-xs">
            The home of verified wrestlers and fighters. Register, get verified, get seen.
          </p>
        </div>
        <div className="text-sm text-white/50">
          © {new Date().getFullYear()} BFCFight. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
