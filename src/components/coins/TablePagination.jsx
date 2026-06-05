import { ChevronLeft, ChevronRight } from "lucide-react";

const Pagination = ({ page, setPage, totalItems = 100, perPage = 25 }) => {
  const totalPages = Math.ceil(totalItems / perPage);

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-between">

      {/* LEFT - PREV */}
      <button
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
        className="
          flex items-center gap-1
          px-4 py-2 rounded-lg
          bg-blue-500/10 border border-blue-500/30
          text-blue-400 hover:text-white
          hover:bg-blue-500/20
          transition disabled:opacity-30
        "
      >
        <ChevronLeft size={16} />
        Prev
      </button>

      {/* CENTER - PAGE NUMBERS (DISPLAY ONLY) */}
      <div className="flex items-center gap-2">
        {pages.map((p) => (
          <span
            key={p}
            className={`
              px-3 py-1.5 rounded-lg text-sm
              ${
                page === p
                  ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white"
                  : "text-gray-400"
              }
            `}
          >
            {p}
          </span>
        ))}
      </div>

      {/* RIGHT - NEXT */}
      <button
        onClick={() => setPage(page + 1)}
        disabled={page === totalPages}
        className="
          flex items-center gap-1
          px-4 py-2 rounded-lg
          bg-blue-500/10 border border-blue-500/30
          text-blue-400 hover:text-white
          hover:bg-blue-500/20
          transition disabled:opacity-30
        "
      >
        Next
        <ChevronRight size={16} />
      </button>

    </div>
  );
};

export default Pagination;