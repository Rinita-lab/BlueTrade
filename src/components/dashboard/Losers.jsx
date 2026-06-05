import { useGetCoinsQuery } from "../../services/api";
import Card from "../common/Card";
import Loader from "../common/Loader";

const Losers = () => {
  const { data, isLoading } = useGetCoinsQuery();

  const losers = data
    ?.slice()
    .sort(
      (a, b) =>
        a.price_change_percentage_24h - b.price_change_percentage_24h
    )
    .slice(0, 4);

  const formatPrice = (price) => {
    if (!price && price !== 0) return "-";

    if (price >= 1e9) return `$${(price / 1e9).toFixed(2)}B`;
    if (price >= 1e6) return `$${(price / 1e6).toFixed(2)}M`;
    if (price >= 1e3) return `$${(price / 1e3).toFixed(2)}K`;

    return `$${price.toFixed(2)}`;
  };

  const formatVolume = (vol) => {
    if (vol >= 1e9) return `${(vol / 1e9).toFixed(2)}B`;
    if (vol >= 1e6) return `${(vol / 1e6).toFixed(2)}M`;
    return vol?.toLocaleString();
};

  if (isLoading) return <Loader />;
  console.log("Losers Data:", losers);

  return (
    <div className="bg-gray-900">
      {/* HEADER */}
      <div className="flex justify-between mb-3">
        <h2 className="text-lg font-semibold text-white">Top Losers</h2>
      </div>

      {/* GRID */}
      <div className="flex justify-center">
        <div className="grid grid-cols-2 gap-4 w-full max-w-[460px]">

          {losers?.map((coin) => (
            <Card
              key={coin.id}
              className="
                bg-gray-800 rounded-xl p-3 text-white border border-gray-700
                transition-all duration-300 hover:-translate-y-1
                hover:border-red-500/40 hover:shadow-[0_0_15px_rgba(239,68,68,0.3)]
              "
            >
              {/* TOP */}
              <div className="flex items-center gap-2 mb-2">
                <img src={coin.image} className="w-6 h-6 rounded-full" />
                <p className="text-sm font-medium">{coin.name}</p>
              </div>

              {/* PRICE */}
              <p className="text-lg font-semibold">
                {formatPrice(coin.current_price)}
              </p>

              {/* INFO */}
              <div className="text-xs text-gray-400 mt-1">
                Rank #{coin.market_cap_rank}
              </div>

              <div className="text-xs text-gray-400">
                Vol: {formatVolume(coin.total_volume)}
              </div>

              {/* CHANGE */}
              <div className="mt-2 text-sm font-semibold text-red-500">
                ▼ {coin.price_change_percentage_24h?.toFixed(2)}%
              </div>
            </Card>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Losers;