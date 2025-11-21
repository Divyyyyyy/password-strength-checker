import PropTypes from "prop-types";

export default function ChipList({ items = [], variant = "warning" }) {
  if (!items.length) {
    return (
      <p className="text-sm text-emerald-200 bg-emerald-400/10 border border-emerald-300/40 rounded-full px-3 py-1 inline-flex">
        All clear
      </p>
    );
  }
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item, idx) => (
        <span
          key={`${item}-${idx}`}
          className={`text-xs px-3 py-1 rounded-full border ${
            variant === "warning"
              ? "bg-rose-500/10 border-rose-400/40 text-rose-200"
              : "bg-slate-500/10 border-slate-400/30 text-slate-200"
          }`}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

ChipList.propTypes = {
  items: PropTypes.arrayOf(PropTypes.string),
  variant: PropTypes.oneOf(["warning", "muted"]),
};

