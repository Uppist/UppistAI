/** @format */

import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar/Sidebar";

export default function Dashboard({ showRoute }) {
  const location = useLocation();
  const path = location.pathname.startsWith("/inbox");

  return (
    <div className="flex ">
      <Sidebar />

      {showRoute && (
        <div className="w-auto lg:absolute lg:left-18 lg:right-0 lg:h-full">
          {!path && <Navbar />}

          <Outlet />
        </div>
      )}
    </div>
  );
}
