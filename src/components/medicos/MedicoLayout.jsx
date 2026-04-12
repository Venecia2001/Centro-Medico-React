import { Outlet } from "react-router-dom";
import "./medicosRol.css";
import SidebarMedico from "./SidebarMedico";

function MedicoLayout() {
  return (
    <div className="admin-container">
      <div className="admin-body">
        <SidebarMedico />

        <main className="divCentralDinamico">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MedicoLayout;
