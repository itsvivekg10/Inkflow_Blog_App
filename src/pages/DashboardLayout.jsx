import React, { useEffect } from "react";
import NavBar from "../components/NavBar";
import { Outlet, useNavigate } from "react-router-dom";

const DashboardLayout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  return (
    <div>
      <NavBar />
      <div className="dashboard-area p-4">
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;
