
const TimeFilter = ({ value, onChange }) => {
  const filters = ["1D", "1W", "1M"];

  return (
    <div className="
      flex gap-2 p-1 
      bg-white/5 backdrop-blur-md 
      border border-white/10 
      rounded-xl
    ">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => onChange(f)}
          className={`
            px-3 py-1.5 text-xs font-medium rounded-lg
            transition-all duration-300 ease-in-out

            ${
              value === f
                ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-[0_0_10px_rgba(59,130,246,0.7)] scale-105"
                : "text-gray-400 hover:text-white hover:bg-blue-500/10"
            }
          `}
        >
          {f}
        </button>
      ))}
    </div>
  );
};

export default TimeFilter;