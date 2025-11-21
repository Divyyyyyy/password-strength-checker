import PropTypes from "prop-types";

export default function SimulationConsole({ text }) {
  return (
    <div className="rounded-3xl border border-white/5 bg-black/40 p-5 font-mono text-sm text-emerald-200 min-h-[140px]">
      <p className="text-xs uppercase tracking-[0.4em] text-slate-400 mb-2">
        Simulation feed
      </p>
      <p className="leading-relaxed whitespace-pre-line">{text}</p>
    </div>
  );
}

SimulationConsole.propTypes = {
  text: PropTypes.string.isRequired,
};

