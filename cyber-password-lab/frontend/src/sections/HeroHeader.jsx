export default function HeroHeader() {
  return (
    <section className="rounded-[40px] border border-white/10 bg-gradient-to-r from-[#0b142c] via-[#131c45] to-[#1e1344] p-8 text-white shadow-[0_30px_80px_rgba(5,10,35,0.6)]">
      <p className="text-xs uppercase tracking-[0.5em] text-slate-300">
        Cyber Fortress · Crafted for
      </p>
      <h1 className="text-4xl md:text-5xl font-display font-semibold mt-3 leading-tight">
        Divya Raj Singh&apos;s Password Security Command Center
      </h1>
      <p className="max-w-3xl text-lg text-slate-200 mt-4">
        Analyze password entropy, visualize crack-time scenarios, and simulate
        modern attack vectors all inside one cinematic interface fueled by React
        + Node.js.
      </p>
      <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-300">
        <span className="px-4 py-2 rounded-full border border-white/15 bg-white/10">
          AI-grade scoring
        </span>
        <span className="px-4 py-2 rounded-full border border-white/15 bg-white/10">
          Attack simulations
        </span>
        <span className="px-4 py-2 rounded-full border border-white/15 bg-white/10">
          Designed by Divya Raj Singh
        </span>
      </div>
    </section>
  );
}

