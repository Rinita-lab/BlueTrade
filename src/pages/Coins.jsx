import { useState } from "react";
import Sidebar from "../components/layout/Sidebar";
import CoinsGrid from "../components/coins/CoinsGrid";

const CoinsPage = () => {
  
  const [search, setSearch] = useState("");

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#0f172a] to-[#020617] h-full">

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <div className="flex-1 p-6">
        <CoinsGrid
          search={search}
          setSearch={setSearch}
        />
      </div>

    </div>
  );
};

export default CoinsPage;