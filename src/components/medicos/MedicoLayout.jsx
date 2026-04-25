import { Outlet } from "react-router-dom";
import "./medicosRol.css";
import SidebarResponsive from "../SidebarResponsive";

function MedicoLayout() {
  return (
    <div className="admin-container">
      <div className="admin-body">
        <SidebarResponsive />

        <main className="divCentralDinamico">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MedicoLayout;
