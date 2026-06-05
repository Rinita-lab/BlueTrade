import Loader from "../common/Loader";
import Pagination from "./TablePagination";
import { useNavigate } from "react-router-dom";

const CoinsTable = ({ coins, isLoading, page, setPage, totalItems }) => {
  const navigate = useNavigate();

  if (isLoading) return <Loader />;
  if (!coins?.length) return <p className="text-red-500">No coins found</p>;
  return (
    <div className="w-full flex justify-center">
      <div className="w-[70%]">

        <div className="
          rounded-2xl
          border border-blue-500/10
          bg-gradient-to-br from-[#0f172a] to-[#020617]
          overflow-hidden
        ">

          {/* TABLE SCROLL */}
          <div className="max-h-[500px] overflow-y-auto">

            <table className="w-full text-sm text-left text-gray-400">

              {/* HEADER */}
              <thead className="text-xs uppercase text-gray-500 bg-[#020617] sticky top-0 z-10 border-b border-white/10">
                <tr>
                  <th className="p-3">Rank</th>
                  <th className="p-3">Coin</th>
                  <th className="p-3">Price</th>
                  <th className="p-3">24h %</th>
                  <th className="p-3">Market Cap</th>
                </tr>
              </thead>

              {/* BODY */}
              <tbody>
                {coins?.map((coin) => (
                  <tr
                    key={coin.id}
                    onClick={() => navigate(`/coins/${coin.id}`)}
                    className="border-b border-white/5 hover:bg-blue-500/5 transition"
                  >
                    <td className="p-3 text-white">
                      #{coin.market_cap_rank}
                    </td>

                    <td className="p-3 flex items-center gap-2">
                      <img src={coin.image} className="w-6 h-6 rounded-full" />
                      <div>
                        <p className="text-white">{coin.name}</p>
                        <p className="text-xs text-gray-500 uppercase">
                          {coin.symbol}
                        </p>
                      </div>
                    </td>

                    <td className="p-3 text-white">
                      ${coin.current_price?.toLocaleString()}
                    </td>

                    <td className={
                      coin.price_change_percentage_24h > 0
                        ? "p-3 text-green-400"
                        : "p-3 text-red-400"
                    }>
                      {coin.price_change_percentage_24h?.toFixed(2)}%
                    </td>

                    <td className="p-3 text-gray-300">
                      ${coin.market_cap?.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

          {/* PAGINATION */}
          <div className="p-3 border-t border-white/10">
            <Pagination
  page={page}
  setPage={setPage}
  totalItems={totalItems}
  perPage={25}
/>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CoinsTable;