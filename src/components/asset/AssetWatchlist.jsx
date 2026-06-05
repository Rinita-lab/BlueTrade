import { useSelector, useDispatch } from "react-redux";
import { removeFromWatchlist } from "../../features/crypto/watchlistSlice";

const AssetWatchlist = () => {
  const dispatch = useDispatch();

  // ✅ get from redux (single source of truth)
  const list = useSelector((state) => state.watchlist.items);

  const handleRemove = (id) => {
    dispatch(removeFromWatchlist(id));
  };

  return (
    <div className="p-5 rounded-2xl bg-[#020617] border border-[#3A73AA]/20 h-full">

      {/* HEADER */}
      <h2 className="text-white text-lg font-semibold mb-4">
        Watchlist
      </h2>

      {list.length === 0 ? (
        <p className="text-gray-500 text-sm">
          No coins added
        </p>
      ) : (
        <div className="space-y-3">

          {list.map((c) => (
            <div
              key={c.id}
              className="
                flex items-center justify-between
                p-3 rounded-xl
                bg-[#020617]
                border border-transparent
                hover:border-[#3A73AA]/40
                hover:bg-[#0b1220]
                transition-all duration-300
                hover:scale-[1.02]
              "
            >
              {/* LEFT */}
              <div className="flex items-center gap-3">
                <img src={c.image} className="w-6 h-6 rounded-full" />
                <span className="text-white font-medium">
                  {c.name}
                </span>
              </div>

              {/* RIGHT */}
              <div className="text-right flex items-center gap-3">

                {/* PRICE + CHANGE */}
                <div>
                  <p className="text-[#B0C8DE] text-sm font-semibold">
                    ${c.price.toLocaleString()}
                  </p>

                  <p
                    className={`text-xs font-medium ${
                      c.change > 0
                        ? "text-emerald-400"
                        : "text-rose-400"
                    }`}
                  >
                    {c.change.toFixed(2)}%
                  </p>
                </div>

                {/* REMOVE */}
                <button
                  onClick={() => handleRemove(c.id)}
                  className="
                    text-xs px-3 py-1 rounded-md
                    text-gray-400 hover:text-red-400
                    hover:bg-red-500/10
                    transition
                  "
                >
                  ✕
                </button>

              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
};

export default AssetWatchlist;