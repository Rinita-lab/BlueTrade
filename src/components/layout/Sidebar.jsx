import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BarChart3,
  Newspaper,
  LineChart,
  Settings,
  HelpCircle,
  Info,
} from "lucide-react";

const Sidebar = () => {
  const linkClass =
    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200";

  const activeClass = `
  bg-blue-600/20 
  text-blue-400 
  shadow-[0_0_12px_rgba(59,130,246,0.6)]
`;
  const inactiveClass = `
  text-gray-400 
  hover:bg-blue-500/10 
  hover:text-blue-300
  transition-all duration-300
`;
  return (
    <div className="w-64 h-full
  bg-gradient-to-b from-[#0f172a] to-[#020617]
  border-r border-blue-500/10
  backdrop-blur-xl
  flex flex-col justify-between
  p-5">

      {/* TOP */}
      <div>
        {/* LOGO */}
        <h1 className="text-xl font-bold mb-6 text-blue-500">
          BlueTrade
        </h1>

        {/* MAIN NAV */}
        <nav className="space-y-2">

          <NavLink to="/" end className={({ isActive }) =>
            `${linkClass} ${isActive ? activeClass : inactiveClass}`
          }>
            <LayoutDashboard size={18}/> Dashboard
          </NavLink>

          <NavLink to="/coins" className={({ isActive }) =>
            `${linkClass} ${isActive ? activeClass : inactiveClass}`
          }>
            <LineChart size={18}/> Coins
          </NavLink>


        </nav>

        {/* LOWER SECTION */}
        <div className="mt-6 pt-4 border-t border-gray-800 space-y-2">
          
          <div className={linkClass + " text-gray-500"}>
            <Settings size={18}/> Settings
          </div>

          <div className={linkClass + " text-gray-500"}>
            <HelpCircle size={18}/> Help Center
          </div>

          <div className={linkClass + " text-gray-500"}>
            <Info size={18}/> About Us
          </div>

        </div>
      </div>

      {/* (OPTIONAL EMPTY SPACE OR FUTURE BUTTONS) */}
      <div />
      
    </div>
  );
};

export default Sidebar;