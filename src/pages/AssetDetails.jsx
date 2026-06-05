import { useParams, useNavigate } from "react-router-dom";
import { useGetCoinByIdQuery } from "../services/api";
import Loader from "../components/common/Loader";

import AssetHeader from "../components/asset/AssetHeader";
import AssetChart from "../components/asset/AssetChart";
import AssetWatchlist from "../components/asset/AssetWatchlist";
import AssetStats from "../components/asset/AssetStats";
import AssetExtra from "../components/asset/AssetExtra";

import { useDispatch, useSelector } from "react-redux";
import { toggleWatchlist } from "../features/crypto/watchlistSlice";

const AssetDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, isLoading, error } = useGetCoinByIdQuery(id);

  const dispatch = useDispatch();
  const watchlist = useSelector((state) => state.watchlist.items);

  // ✅ safe check
  const isInWatchlist = data
    ? watchlist.some((c) => c.id === data.id)
    : false;

  const handleToggleWatchlist = () => {
    if (!data) return; // ✅ safety guard

    dispatch(
      toggleWatchlist({
        id: data.id,
        name: data.name,
        image: data.image.small,
        price: data.market_data.current_price.usd,
        change: data.market_data.price_change_percentage_24h,
      })
    );
  };

  // ✅ keep hooks above, then return
  if (isLoading) return <Loader />;
  if (error) return <p className="text-red-500 p-4">Failed to load asset</p>;

  return (
    <div className="py-12 px-24 space-y-6 overflow-y-auto h-full">

      {/* 🔥 BREADCRUMB */}
      <div className="flex items-center gap-2 text-sm">

        <button
          onClick={() => navigate("/coins")}
          className="text-gray-400 hover:text-blue-400 transition"
        >
          Coins
        </button>

        <span className="text-gray-600">/</span>

        <div className="flex items-center gap-3 text-blue-300 font-medium">
          <img
            src={data.image.small}
            className="w-4 h-4 rounded-full"
          />
          {data.name}
        </div>

      </div>

      <div className="p-12 space-y-6">

        {/* HEADER */}
        <AssetHeader
          coin={data}
          isInWatchlist={isInWatchlist}
          onToggleWatchlist={handleToggleWatchlist}
        />

        {/* CHART + WATCHLIST */}
        <div className="flex gap-6">
          <div className="w-2/3">
            <AssetChart id={id} />
          </div>

          <div className="w-1/3">
            {/* ✅ no props needed */}
            <AssetWatchlist />
          </div>
        </div>

        {/* BOTTOM */}
        <div className="flex gap-6">
          <div className="w-1/2">
            <AssetStats coin={data} />
          </div>

          <div className="w-1/2">
            <AssetExtra coin={data} />
          </div>
        </div>

      </div>
    </div>
  );
};

export default AssetDetails;