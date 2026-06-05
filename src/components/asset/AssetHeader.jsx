import Card from "../common/Card";
import {
  DollarSign,
  TrendingUp,
  BarChart3,
  Activity,
} from "lucide-react";

const formatNumber = (num) => {
  if (!num) return "N/A";
  if (num >= 1e9) return `${(num / 1e9).toFixed(2)}B`;
  if (num >= 1e6) return `${(num / 1e6).toFixed(2)}M`;
  if (num >= 1e3) return `${(num / 1e3).toFixed(2)}K`;
  return num.toLocaleString();
};

const AssetHeader = ({ coin, isInWatchlist, onToggleWatchlist }) => {
  const data = coin.market_data;
  const change = data.price_change_percentage_24h;

  const stats = [
    {
      label: "Price",
      main: `$${data.current_price.usd.toLocaleString()}`,
      sub: `H: ${formatNumber(data.high_24h.usd)} • L: ${formatNumber(data.low_24h.usd)}`,
      icon: DollarSign,
      color: "from-blue-500/30 to-cyan-500/10",
    },
    {
      label: "24h Change",
      main: `${change?.toFixed(2)}%`,
      sub: `Δ $${data.price_change_24h.toFixed(2)}`,
      icon: TrendingUp,
      positive: change > 0,
      color: change > 0
        ? "from-green-500/30 to-emerald-500/10"
        : "from-red-500/30 to-rose-500/10",
    },
    {
      label: "Market Cap",
      main: `$${formatNumber(data.market_cap.usd)}`,
      sub: `Rank #${coin.market_cap_rank}`,
      icon: BarChart3,
      color: "from-blue-500/30 to-cyan-500/10",
    },
    {
      label: "Volume",
      main: `$${formatNumber(data.total_volume.usd)}`,
      sub: `Supply ${formatNumber(data.circulating_supply)}`,
      icon: Activity,
      color: "from-blue-500/30 to-cyan-500/10",
    },
  ];

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex items-center gap-4">
  <img src={coin.image.large} className="w-12 h-12" />

  <div>
    {/* 🔥 NAME + BUTTON */}
    <div className="flex items-center gap-5">
      <h2 className="text-white text-2xl font-bold">
        {coin.name}
      </h2>

      <button
        onClick={onToggleWatchlist}
        className={`
          px-3 py-1 text-xs rounded-lg border transition-all duration-300
          ${
            isInWatchlist
              ? "bg-emerald-500/10 text-emerald-400 border-emerald-400/30"
              : "bg-[#3A73AA]/20 text-[#B0C8DE] border-[#3A73AA]/30"
          }
          hover:shadow-[0_0_10px_rgba(58,115,170,0.4)]
          hover:scale-[1.05]
        `}
      >
        {isInWatchlist ? "✓ Added" : "Add to Watchlist"}
      </button>
    </div>

    {/* SYMBOL */}
    <p className="text-gray-300 text-sm uppercase">
      {coin.symbol}
    </p>
  </div>
</div>

      {/* CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

        {stats.map((s, i) => {
          const Icon = s.icon;

          return (
            <Card
              key={i}
              className="
                relative overflow-hidden group p-4

                bg-gradient-to-br from-[#020617] via-[#0b1220] to-[#020617]
                border border-white/10

                hover:border-blue-500/40
                hover:shadow-[0_0_30px_rgba(59,130,246,0.35)]

                transition-all duration-300
                hover:-translate-y-1 hover:scale-[1.02]
              "
            >

              {/* COLOR BACKDROP */}
              <div className={`absolute inset-0 bg-gradient-to-br ${s.color} opacity-30 group-hover:opacity-50 transition`} />

              {/* SHINE */}
              <div className="absolute inset-0 opacity-0 bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:opacity-100 transition" />

              {/* CONTENT */}
              <div className="relative z-10 flex flex-col gap-3">

                {/* TOP ROW (ICON + LABEL) */}
                <div className="flex items-center justify-between">

                  <p className="text-gray-300 text-sm font-medium">
                    {s.label}
                  </p>

                  {/* ICON BADGE */}
                  <div className="
                    p-2 rounded-lg
                    bg-white/10
                    border border-white/10
                    backdrop-blur-md
                  ">
                    <Icon
                      size={16}
                      className={`
                        ${
                          s.label === "24h Change"
                            ? s.positive
                              ? "text-green-400"
                              : "text-red-400"
                            : "text-blue-400"
                        }
                      `}
                    />
                  </div>

                </div>

                {/* MAIN VALUE */}
                <p
                  className={`
                    text-xl font-bold
                    ${
                      s.label === "24h Change"
                        ? s.positive
                          ? "text-green-400"
                          : "text-red-400"
                        : "text-white"
                    }
                  `}
                >
                  {s.main}
                </p>

                {/* SUB */}
                <p className="text-sm text-gray-300">
                  {s.sub}
                </p>

              </div>

            </Card>
          );
        })}

      </div>

    </div>
  );
};

export default AssetHeader;