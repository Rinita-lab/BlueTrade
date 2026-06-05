import { useState } from "react";
import { useGetCoinsQuery } from "../../services/api";
import CoinsTable from "./CoinsTable";
import SearchBar from "../layout/SearchBar";
import Button from "../common/Button";


const CoinsGrid = ({ search, setSearch }) => {
  const [input, setInput] = useState("");
  const [page, setPage] = useState(1);

  const { data = [], isLoading } = useGetCoinsQuery();

  const handleSearch = () => {
    setSearch(input);
    setPage(1);
  };

  // ✅ filter
  const filteredCoins = search
    ? data.filter(
        (coin) =>
          coin.name.toLowerCase().includes(search.toLowerCase()) ||
          coin.symbol.toLowerCase().includes(search.toLowerCase())
      )
    : data;

  const perPage = 25;
  const start = (page - 1) * perPage;
  const paginatedCoins = filteredCoins.slice(start, start + perPage);

  
  return (
    <div>
      {/* <h1 className="text-xl font-bold text-white mb-12">
        Coins List
      </h1> */}

      <div className="flex gap-2 mt-12 mb-16 justify-center">
        <SearchBar
          value={input}
          onChange={setInput}
          placeholder="Search coins..."
           onClear={() => {
            setInput("");   // clear input
            setSearch("");  // 🔥 clear filter
            setPage(1);     // reset pagination
        }}
        />

        <Button onClick={handleSearch}>
          Search
        </Button>
      </div>

      <CoinsTable
        coins={paginatedCoins}
        isLoading={isLoading}
        page={page}
        setPage={setPage}
        totalItems={filteredCoins.length}
      />
    </div>
  );
};

export default CoinsGrid;