import PropTypes from "prop-types";
import { motion } from "framer-motion";

export default function AttackCard({ attack, onSimulate }) {
  return (
    <motion.article
      layout
      className="rounded-3xl border border-white/5 bg-gradient-to-br from-white/10 to-white/5 p-5 flex flex-col gap-3 hover:shadow-glow transition"
      whileHover={{ y: -4 }}
    >
      <div className="flex items-center justify-between">
        <h4 className="text-lg font-semibold text-white">{attack.name}</h4>
        <span className="text-xs px-2 py-1 rounded-full bg-white/10 text-slate-200">
          {attack.speed}
        </span>
      </div>
      <p className="text-slate-300 text-sm leading-relaxed">{attack.description}</p>
      <p className="text-xs text-slate-400 uppercase tracking-[0.3em]">
        Mitigation
      </p>
      <p className="text-slate-100 text-sm">{attack.mitigation}</p>
      <button
        className="mt-auto rounded-2xl bg-gradient-to-r from-emerald-300 to-cyan-400 text-black font-semibold py-2 px-4 hover:shadow-glow"
        onClick={() => onSimulate(attack)}
      >
        Simulate attack
      </button>
    </motion.article>
  );
}

AttackCard.propTypes = {
  attack: PropTypes.shape({
    name: PropTypes.string,
    description: PropTypes.string,
    mitigation: PropTypes.string,
    speed: PropTypes.string,
  }).isRequired,
  onSimulate: PropTypes.func.isRequired,
};

