import { NavLink } from "react-router-dom";
import "./medicosRol.css";
import { useAuth } from "../../context/controlSesiones";

function SidebarMedico() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout(); // Llama a la función del contexto
    navigate("/medico"); // Redirige al usuario al inicio
  };

  return (
    <aside className="sidebar">
      <h2 className="sidebar-logo">Panel Admin Medico</h2>

      <nav className="sidebar-nav">
        <NavLink to="/medico" className="sidebar-link">
          Dashboard
        </NavLink>

        <NavLink to="/medico/citas" className="sidebar-link">
          Citas
        </NavLink>

        <NavLink to="/medico/horarios" className="sidebar-link">
          Horarios
        </NavLink>

        {/* <NavLink to="/" className="sidebar-link logout">
          Volver al inicio
        </NavLink> */}

        <button onClick={handleLogout} className="sidebar-link logout">
          Cerrar Sesión
        </button>
      </nav>
    </aside>
  );
}

export default SidebarMedico;
