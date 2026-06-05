import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  Sector,
} from "recharts";
import { useGetGlobalDataQuery } from "../../services/api";
import { useState } from "react";

const CustomShape = (props) => {
  const {
    cx,
    cy,
    innerRadius,
    outerRadius,
    startAngle,
    endAngle,
    fill,
    isActive,
  } = props;

  return (
    <g>
      {/* Glow only when active */}
      {isActive && (
        <Sector
          cx={cx}
          cy={cy}
          innerRadius={innerRadius}
          outerRadius={outerRadius + 8}
          startAngle={startAngle}
          endAngle={endAngle}
          fill={fill}
          style={{
            filter: "drop-shadow(0 0 14px rgba(34,211,238,0.6))",
          }}
        />
      )}

      {/* Main slice */}
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={isActive ? outerRadius + 4 : outerRadius}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        stroke="none"
        style={{
          transition: "all 0.3s ease",
          cursor: "pointer",
        }}
      />
    </g>
  );
};

const AssetExtra = ({ coin }) => {
  const { data: globalData, isLoading } = useGetGlobalDataQuery();
  const [activeIndex, setActiveIndex] = useState(null);

  if (!coin || isLoading || !globalData) return null;

  const coinCap = coin.market_data.market_cap.usd;
  const totalCap = globalData.data.total_market_cap.usd;

  const coinPercent = (coinCap / totalCap) * 100;

  const data = [
    { name: coin.name, value: coinPercent, fill: "url(#coinGrad)" },
    { name: "Others", value: 100 - coinPercent, fill: "url(#otherGrad)" },
  ];

  return (
    <div className="p-8 rounded-2xl bg-[#020617] border border-white/10 relative">

      <h3 className="text-white font-semibold mb-4">
        Market Share
      </h3>

      <div className="absolute top-5 right-5 flex flex-col gap-3 text-base p-7">
        <div className="flex items-center gap-3">
            <span className="w-3.5 h-3.5 rounded-full"
                style={{ backgroundColor: "#3A73AA" }}
            ></span>
            <span className="text-gray-200 font-medium">
                {coin.name}
            </span>
        </div>

        <div className="flex items-center gap-3">
            <span
                className="w-3.5 h-3.5 rounded-full"
                style={{ backgroundColor: "#1e293b" }}
            ></span>
            <span className="text-gray-400 font-medium">
                Others
            </span>
        </div>
      </div>

      {/* CENTER TEXT */}
      <div className="absolute inset-0 flex items-center justify-center">
    <p className="text-white text-3xl font-semibold translate-y-[6px]">
      {coinPercent.toFixed(1)}%
    </p>
  </div>


      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <defs>
            <linearGradient id="coinGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#B0C8DE" />
            <stop offset="100%" stopColor="#3A73AA" />
            </linearGradient>

            <linearGradient id="otherGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#020617" />
            </linearGradient>
          </defs>

          <Pie
            data={data}
            dataKey="value"
            cx="50%"   // ✅ force true center
      cy="50%"   // ✅ force true center
      innerRadius={80}   // slightly bigger hole → better spacing
      outerRadius={110}
            paddingAngle={2}
            shape={(props) => (
              <CustomShape
                {...props}
                isActive={props.index === activeIndex}
              />
            )}
            onMouseEnter={(_, i) => setActiveIndex(i)}
            onMouseLeave={() => setActiveIndex(null)}
            isAnimationActive
          />

          <Tooltip
            formatter={(value) => `${value.toFixed(2)}%`}
            contentStyle={{
              backgroundColor: "#020617",
              border: "1px solid rgba(34,211,238,0.2)",
              borderRadius: "12px",
              backdropFilter: "blur(8px)",
              color: "#a5f3fc",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AssetExtra;