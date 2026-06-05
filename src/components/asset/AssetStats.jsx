const AssetStats = ({ coin }) => {
  const data = coin.market_data;

  const stats = [
    { label: "Market Cap Rank", value: `#${coin.market_cap_rank}` },
    {
      label: "Total Supply",
      value: data.total_supply
        ? data.total_supply.toLocaleString()
        : "N/A",
    },
    {
      label: "Max Supply",
      value: data.max_supply
        ? data.max_supply.toLocaleString()
        : "N/A",
    },
    {
      label: "24h High",
      value: `$${data.high_24h.usd.toLocaleString()}`,
    },
    {
      label: "24h Low",
      value: `$${data.low_24h.usd.toLocaleString()}`,
    },
  ];

  return (
    <div className="p-8 rounded-2xl bg-[#020617] border border-[#3A73AA]/20">

      {/* HEADER */}
      <h2 className="text-white text-lg font-bold mb-3 tracking-wide">
        Key Stats
      </h2>

      <div className="space-y-3">
        {stats.map((s, i) => (
          <div
            key={i}
            className="flex justify-between items-center px-4 py-2 rounded-xl 
                       bg-[#020617] border border-transparent
                       hover:border-[#3A73AA]/40
                       hover:bg-[#0b1220]
                       transition-all duration-300
                       hover:scale-[1.02]"
            style={{
              boxShadow:
                "0 0 0px rgba(58,115,170,0)",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.boxShadow =
                "0 0 12px rgba(58,115,170,0.25)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.boxShadow =
                "0 0 0px rgba(58,115,170,0)")
            }
          >
            {/* LABEL */}
            <span className="text-gray-400 text-sm font-medium">
              {s.label}
            </span>

            <span
                className={`text-base font-semibold transition-all duration-300 ${
                s.label === "24h High"
                    ? "text-emerald-400"
                    : s.label === "24h Low"
                    ? "text-rose-400"
                    : "text-[#B0C8DE]"
                }`}
            >
                {s.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AssetStats;