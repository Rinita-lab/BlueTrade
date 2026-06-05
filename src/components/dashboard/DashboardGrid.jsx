import OverviewChart from "./OverviewChart";
import TrendingCoins from "./TrendingCoins";
import Gainers from "./Gainers";
import Losers from "./Losers";

const DashboardGrid = () => {
  return (
    <div className="p-4 grid grid-cols-3 gap-6 h-full ">

      {/* LEFT COLUMN */}
      <div className="col-span-2 flex flex-col gap-6 ">

        {/* CHART */}
        <div className="bg-gray-900 p-4 rounded-xl flex-1">
          <OverviewChart />
        </div>

        {/* RECENT COINS */}
        <div className="bg-gray-900 p-4 rounded-xl flex-1 ">
          <TrendingCoins />
        </div>

      </div>

      {/* RIGHT COLUMN */}
      <div className="flex flex-col gap-6 h-full ">

        {/* GAINERS */}
        <div className="bg-gray-900 p-4 rounded-xl flex-1">
          <Gainers />
        </div>

        {/* LOSERS */}
        <div className="bg-gray-900 p-4 rounded-xl flex-1">
          <Losers />
        </div>

      </div>

    </div>
  );
};

export default DashboardGrid;