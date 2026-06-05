import { useGetTrendingCoinsQuery } from "../../services/api";
import Card from "../common/Card";
import Loader from "../common/Loader";

const TrendingCoins = () => {
  const { data, isLoading, error } = useGetTrendingCoinsQuery();

  // CoinGecko trending structure: coins -> item
  const coins = data?.coins?.slice(0, 5);

  if (isLoading) return <Loader />;
  if (error) return <p className="text-red-500">Failed to load trending coins</p>;

  const formatNumber = (num) => {
    if (!num && num !== 0) return "-";

    if (typeof num === "string") {
      num = Number(num.replace(/[$,]/g, ""));
    }

    if (num >= 1e9) return `${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(2)}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(2)}K`;

    return num.toFixed(2);
  };

  console.log("Trending Coins Data:", coins);

  return (
    <div className="bg-gray-900 p-3 overflow-hidden">

      {/* HEADER */}
      <div className="mb-2">
        <h2 className="text-lg font-semibold text-white">
          Trending Coins
        </h2>
      </div>

      {/* TABLE */}
      <Card className="overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 border border-blue-500/10 shadow-inner">

        <table className="w-full text-sm text-left text-gray-400">

          {/* HEAD */}
          <thead className="text-xs uppercase text-gray-500 border-b border-gray-800">
            <tr>
              <th className="py-2">Rank</th>
              <th className="py-2">Coin</th>
              <th className="py-2">Price</th>
              <th className="py-2">Change %</th>
              <th className="py-2">Volume</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {coins?.map((item) => {
              const coin = item.item;

              return (
                <tr
                  key={coin.id}
                  className="border-b last:border-b-0 border-gray-800 hover:bg-blue-500/10 transition"
                >

                  {/* RANK */}
                  <td className="py-3 text-white">
                    #{coin.market_cap_rank || "-"}
                  </td>

                  {/* NAME */}
                  <td className="py-3 flex items-center gap-2">
                    <img
                      src={coin.small}
                      className="w-6 h-6 rounded-full"
                      alt={coin.name}
                    />
                    <span className="text-white">{coin.name}</span>
                  </td>

                  {/* Price */}
                  <td className="py-3 uppercase">
                    ${formatNumber(coin.data.price)}
                  </td>

                  {/* Change % */}
                  <td className="py-3 text-white-400">
                    {coin.data.price_change_percentage_24h.usd.toFixed(2)}%
                  </td>

                  {/* Volume */}
                  <td className="py-3 text-green-400">
                    {formatNumber(coin.data.total_volume)}
                  </td>

                </tr>
              );
            })}
          </tbody>

        </table>
      </Card>

    </div>
  );
};

export default TrendingCoins;