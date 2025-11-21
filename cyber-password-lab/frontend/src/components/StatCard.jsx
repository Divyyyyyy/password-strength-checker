import PropTypes from "prop-types";

export default function StatCard({ label, value, hint }) {
  return (
    <article className="rounded-2xl border border-white/5 bg-white/5 backdrop-blur-lg p-4 shadow-lg shadow-black/30">
      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
        {label}
      </p>
      <p className="text-2xl font-semibold text-white mt-1">{value}</p>
      {hint && <p className="text-sm text-slate-400">{hint}</p>}
    </article>
  );
}

StatCard.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  hint: PropTypes.string,
};

