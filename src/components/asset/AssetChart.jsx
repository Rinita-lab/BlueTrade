import { useState, useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import TimeFilter from "../dashboard/TimeFilter";
import { useGetCoinMarketChartQuery } from "../../services/api";
import Loader from "../common/Loader";

const timeMap = {
  "1D": 1,
  "1W": 7,
  "1M": 30,
};

const AssetChart = ({ id }) => {
  const [filter, setFilter] = useState("1D");
  const days = timeMap[filter];

  const { data, isLoading } = useGetCoinMarketChartQuery({
    id,
    days,
  });

  // 🔥 FIX 1: CLEAN + REDUCE DATA
  const chartData = useMemo(() => {
    if (!data?.prices) return [];

    const step =
      days === 1 ? 3 :
      days === 7 ? 6 :
      10;

    return data.prices
      .filter((_, i) => i % step === 0)
      .map(([t, p]) => ({
        time: t,
        price: Number(p.toFixed(2)),
      }));
  }, [data, days]);

  // 🔥 TREND COLOR
  const isUp =
    chartData.length > 0 &&
    chartData[0].price < chartData[chartData.length - 1].price;

  const strokeColor = isUp ? "#22c55e" : "#ef4444";

  // 🔥 TIME FORMAT
  const formatTime = (t) => {
    const d = new Date(t);

    if (days === 1) {
      return d.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    }

    return d.toLocaleDateString([], {
      day: "numeric",
      month: "short",
    });
  };

  if (isLoading) return <Loader />;

  return (
    <div className="p-5 rounded-2xl bg-[#020617] border border-white/10">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">

        <div>
          <h2 className="text-white font-semibold text-xl">
            Price Chart
          </h2>

          {/* 🔥 LIVE PRICE */}
          <p className="text-lg text-gray-400">
            ${chartData.at(-1)?.price}
          </p>
        </div>

        <TimeFilter value={filter} onChange={setFilter} />
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={chartData}>

          {/* 🔥 GRADIENT */}
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="5%"
                stopColor={strokeColor}
                stopOpacity={0.5}
              />
              <stop
                offset="95%"
                stopColor={strokeColor}
                stopOpacity={0}
              />
            </linearGradient>
          </defs>

          {/* 🔥 SOFT GRID */}
          <CartesianGrid
            strokeDasharray="3 3"
            strokeOpacity={0.05}
            vertical={false}
          />

          {/* 🔥 X AXIS FIX */}
          <XAxis
            dataKey="time"
            tickFormatter={formatTime}
            minTickGap={40}
            tick={{ fill: "#9ca3af", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />

          {/* 🔥 Y AXIS */}
          <YAxis
            tick={{ fill: "#9ca3af", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={55}
            domain={["auto", "auto"]}
            tickFormatter={(v) =>
              v > 1000
                ? `$${(v / 1000).toFixed(1)}K`
                : `$${v}`
            }
          />

          {/* 🔥 TOOLTIP */}
          <Tooltip
            labelFormatter={(label) =>
              new Date(label).toLocaleString()
            }
            contentStyle={{
              backgroundColor: "#020617",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "10px",
              backdropFilter: "blur(6px)",
            }}
            labelStyle={{ color: "#9ca3af" }}
            formatter={(value) => [`$${value}`, "Price"]}
          />

          {/* 🔥 AREA (MAIN MAGIC) */}
          <Area
            type="monotone"
            dataKey="price"
            stroke={strokeColor}
            fill="url(#chartGradient)"
            strokeWidth={2.5}
            dot={false}
            activeDot={{
              r: 5,
              stroke: strokeColor,
              strokeWidth: 2,
              fill: "#020617",
            }}
            isAnimationActive={true}
            animationDuration={800}
          />

        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AssetChart;