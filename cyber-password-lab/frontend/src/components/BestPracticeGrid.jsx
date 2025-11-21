import PropTypes from "prop-types";

export default function BestPracticeGrid({ checklist = [] }) {
  return (
    <ul className="space-y-3">
      {checklist.map((item) => (
        <li
          key={item.label}
          className="flex items-center gap-3 rounded-2xl border border-white/5 bg-white/5 px-4 py-3"
        >
          <span
            className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${
              item.pass ? "border-green-300 text-green-300" : "border-white/20 text-transparent"
            }`}
          >
            ✓
          </span>
          <span className="text-sm text-slate-200">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}

BestPracticeGrid.propTypes = {
  checklist: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string,
      pass: PropTypes.bool,
    })
  ),
};

