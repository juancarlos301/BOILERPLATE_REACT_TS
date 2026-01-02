import { Navbar } from "../components";
import { Outlet } from "react-router-dom";
import "./mainLayout.css";

export const MainLayaout = () => {
  return (
    <div className="main-layout">
      <Navbar />
      <main className="main-content">
        <div className="content-container">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
