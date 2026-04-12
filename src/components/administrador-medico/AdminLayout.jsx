import { Outlet } from "react-router-dom";
import "./admin.css";
import Sidebar from "./Sidebar";

function AdminLayout() {
  return (
    <div className="admin-container">
      <div className="admin-body">
        <Sidebar />

        <main className="mainCentralContenido">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
