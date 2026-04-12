import { NavLink } from "react-router-dom";
import "./admin.css";
import { useAuth } from "../../context/controlSesiones";

function Sidebar() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout(); // Llama a la función del contexto
    navigate("/"); // Redirige al usuario al inicio
  };

  return (
    <aside className="sidebar">
      <h2 className="sidebar-logo">Panel Admin</h2>

      <nav className="sidebar-nav">
        <NavLink to="/administrador/usuarios" className="sidebar-link">
          Dashboard
        </NavLink>

        <NavLink to="/administrador" end className="sidebar-link">
          Usuarios
        </NavLink>

        <NavLink to="/administrador/medicos" className="sidebar-link">
          Medicos
        </NavLink>

        <NavLink to="/administrador/especialidades" className="sidebar-link">
          Especialidades
        </NavLink>

        <NavLink to="/administrador/citas" className="sidebar-link">
          Citas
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

export default Sidebar;
