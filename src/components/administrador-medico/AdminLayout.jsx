import { Outlet } from "react-router-dom";
import "./admin.css";
import SidebarResponsive from "../SidebarResponsive";

function AdminLayout() {
  return (
    <div className="admin-container">
      <div className="admin-body">
        <SidebarResponsive />

        <main className="mainCentralContenido">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
