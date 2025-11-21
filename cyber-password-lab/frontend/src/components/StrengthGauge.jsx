import PropTypes from "prop-types";

const labels = [
  { min: 0, label: "Weak", color: "from-rose-500 to-orange-400" },
  { min: 50, label: "Moderate", color: "from-orange-400 to-amber-300" },
  { min: 75, label: "Strong", color: "from-emerald-300 to-teal-400" },
];

export default function StrengthGauge({ score = 0 }) {
  const descriptor =
    labels.slice().reverse().find((item) => score >= item.min) || labels[0];
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-300">
          Strength
        </p>
        <p className="font-semibold text-lg text-white">{descriptor.label}</p>
      </div>
      <div className="w-full h-4 rounded-full bg-white/10 overflow-hidden shadow-inner">
        <div
          className={`h-full bg-gradient-to-r ${descriptor.color} transition-all duration-300`}
          style={{ width: `${score}%` }}
        />
      </div>
      <p className="text-xs text-slate-400 mt-1">{score}% resilient</p>
    </div>
  );
}

StrengthGauge.propTypes = {
  score: PropTypes.number,
};

