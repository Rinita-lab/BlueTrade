import Sidebar from "../components/layout/Sidebar";
import DashboardGrid from "../components/dashboard/DashboardGrid";

const Dashboard = () => {
  return (
    <div className="flex h-full bg-gray-950 overflow-y-auto">

      {/* SIDEBAR */}
      <div className="transition-all duration-300 ease-in-out">
        <Sidebar />
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 overflow-y-auto h-full scrollbar-hide p-3">
          {/* 🔥 FADE-IN + SLIDE */}
          <div className="opacity-0 animate-[fadeIn_0.6s_ease-out_forwards] ">
            <DashboardGrid />
          </div>
      </div>

    </div>
  );
};

export default Dashboard;