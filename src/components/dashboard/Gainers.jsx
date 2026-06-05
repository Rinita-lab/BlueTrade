import { useGetCoinsQuery } from "../../services/api";
import Card from "../common/Card";
import Loader from "../common/Loader";

// const gainers = [
//   {
//     id: 1,
//     name: "Bitcoin",
//     symbol: "BTC",
//     price: "$43,200",
//     rank: 1,
//     volume: "$28B",
//     change: "+5.2%",
//     image: "https://assets.coingecko.com/coins/images/1/large/bitcoin.png",
//   },
//   {
//     id: 2,
//     name: "Ethereum",
//     symbol: "ETH",
//     price: "$2,900",
//     rank: 2,
//     volume: "$15B",
//     change: "+4.1%",
//     image: "https://assets.coingecko.com/coins/images/279/large/ethereum.png",
//   },
//   {
//     id: 3,
//     name: "Solana",
//     symbol: "SOL",
//     price: "$110",
//     rank: 5,
//     volume: "$3B",
//     change: "+7.8%",
//     image: "https://assets.coingecko.com/coins/images/4128/large/solana.png",
//   },
//   {
//     id: 4,
//     name: "Polygon",
//     symbol: "MATIC",
//     price: "$1.20",
//     rank: 10,
//     volume: "$1.2B",
//     change: "+6.3%",
//     image: "https://assets.coingecko.com/coins/images/4713/large/matic-token-icon.png",
//   },
// ];

const Gainers = () => {
    const { data, isLoading } = useGetCoinsQuery();
    const gainers = data
        ?.slice()
        .sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h)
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
    
    if (isLoading) return <Loader/>;

 
    console.log("Gainers Data:", gainers);
  return (
    <div className="bg-gray-900">

      {/* HEADER */}
      <div className="flex justify-between mb-3">
        <h2 className="text-lg font-semibold text-white">Top Gainers</h2>
      </div>

      {/* GRID CENTERED */}
      <div className="flex justify-center">
        <div className="grid grid-cols-2 gap-4 w-full max-w-[460px]">

          {gainers.map((coin) => (
            <Card
              key={coin.id}
              className="
               bg-gray-800 rounded-xl p-3 text-white border border-gray-700 transition-all duration-300 hover:-translate-y-1 hover:border-green-500/40 hover:shadow-[0_0_15px_rgba(34,197,94,0.3)]"
            >

              {/* TOP */}
              <div className="flex items-center gap-2 mb-2">
                <img src={coin.image} className="w-6 h-6 rounded-full" />
                <p className="text-sm font-medium">{coin.name}</p>
              </div>

              {/* PRICE */}
              <p className="text-lg font-semibold">{formatPrice(coin.current_price)}</p>

              {/* INFO */}
              <div className="text-xs text-gray-400 mt-1">
                Rank #{coin.market_cap_rank}
              </div>

              <div className="text-xs text-gray-400">
                Vol: {formatVolume(coin.total_volume)}
              </div>

              {/* CHANGE */}
              <div className="mt-2 text-sm font-semibold text-green-500">
                ▲ {coin.price_change_percentage_24h?.toFixed(2)}%
              </div>

            </Card>
          ))}

        </div>
      </div>

    </div>
  );
};

export default Gainers;