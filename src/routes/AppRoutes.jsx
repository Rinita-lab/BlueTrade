import {Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import Coins from "../pages/Coins";
import AssetDetails from "../pages/AssetDetails";
const AppRoutes = () => {
  return (
    
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/coins" element={<Coins />} />
        <Route path="/coins/:id" element={<AssetDetails />} />
      </Routes>
    
  );
};

export default AppRoutes;