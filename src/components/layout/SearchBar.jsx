import { Search } from "lucide-react";

const SearchBar = ({ value, onChange, placeholder = "Search..." , onClear }) => {
  
  return (
    <div className="
      flex items-center gap-2
      w-full max-w-md
      bg-white/5 backdrop-blur-md
      border border-white/10
      rounded-xl px-3 py-2
      focus-within:border-blue-500/40
      focus-within:shadow-[0_0_15px_rgba(59,130,246,0.15)]
      transition-all
    ">
      <Search size={16} className="text-gray-400" />

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="
          bg-transparent
          outline-none
          text-sm text-white
          w-full
          placeholder-gray-500
        "
      />

      {value && (
        <button
          onClick={onClear}
          className="
            text-gray-300 hover:text-white
            text-sm font-bold
            transition
            px-1
          "
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;