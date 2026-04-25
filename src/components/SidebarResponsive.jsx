import React, { useState } from "react";
import "./sidebarResposive.css";
import miImagen from "./imagenes/logoLuna-removebg-preview.png";
import { useAuth } from "../context/controlSesiones";
import { NavLink } from "react-router-dom";

function SidebarResponsive() {
  const { user, logout } = useAuth();
  // 2. Estado para controlar si está colapsada
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleLogout = () => {
    logout(); // Llama a la función del contexto
    navigate("/"); // Redirige al usuario al inicio
  };

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div className={`espacioSidebar ${isCollapsed ? "collapsed" : ""}`}>
      {/* 3. El botón para plegar */}
      <button className="sidebar__toggle" onClick={toggleSidebar}>
        <span className="material-symbols-outlined">
          {isCollapsed ? "chevron_right" : "chevron_left"}
        </span>
      </button>

      <aside className="sidebar">
        <ul className="sidebar__list">
          {/* El logo siempre se muestra */}
          <li className={`sidebar__element logoYnombre`}>
            <img src={miImagen} width={isCollapsed ? 40 : 90} alt="logo" />
            {!isCollapsed && <p>NOVA LUNA</p>}
          </li>

          {/* Bloque Condicional por Rol */}
          {user?.rol === 1 ? (
            // --- VISTA PARA EL ADMIN ---
            <>
              <NavLink
                to="/administrador"
                className={`sidebar__element ${isCollapsed ? "sidebar__element--collapsed" : ""}`}
              >
                <span class="material-symbols-outlined sidebar__icons">
                  person
                </span>
                {!isCollapsed && (
                  <div className="sidebar__hide">
                    <p>Usuarios</p>
                  </div>
                )}
              </NavLink>
              <NavLink
                to="/administrador/medicos"
                className={`sidebar__element ${isCollapsed ? "sidebar__element--collapsed" : ""}`}
              >
                <span class="material-symbols-outlined sidebar__icons">
                  health_metrics
                </span>
                {!isCollapsed && (
                  <div className="sidebar__hide">
                    <p>Médicos</p>
                  </div>
                )}
              </NavLink>
              <NavLink
                to="/administrador/especialidades"
                className={`sidebar__element ${isCollapsed ? "sidebar__element--collapsed" : ""}`}
              >
                <span class="material-symbols-outlined sidebar__icons">
                  stethoscope
                </span>
                {!isCollapsed && (
                  <div className="sidebar__hide">
                    <p>Especialidades</p>
                  </div>
                )}
              </NavLink>
              <NavLink
                to="/administrador/citas"
                className={`sidebar__element ${isCollapsed ? "sidebar__element--collapsed" : ""}`}
              >
                <span class="material-symbols-outlined  sidebar__icons">
                  clinical_notes
                </span>
                {!isCollapsed && (
                  <div className="sidebar__hide">
                    <p>Consultas</p>
                  </div>
                )}
              </NavLink>
            </>
          ) : (
            // --- VISTA PARA EL MÉDICO ---
            <>
              <NavLink
                to="/medico"
                className={`sidebar__element ${isCollapsed ? "sidebar__element--collapsed" : ""}`}
              >
                <span class="material-symbols-outlined sidebar__icons">
                  health_metrics
                </span>
                {!isCollapsed && (
                  <div className="sidebar__hide">
                    <p>Médico</p>
                  </div>
                )}
              </NavLink>

              <NavLink
                to="/medico/citas"
                className={`sidebar__element ${isCollapsed ? "sidebar__element--collapsed" : ""}`}
              >
                <span class="material-symbols-outlined  sidebar__icons">
                  clinical_notes
                </span>
                {!isCollapsed && (
                  <div className="sidebar__hide">
                    <p>Consultas</p>
                  </div>
                )}
              </NavLink>

              <NavLink
                to="/medico/horarios"
                className={`sidebar__element ${isCollapsed ? "sidebar__element--collapsed" : ""}`}
              >
                <span class="material-symbols-outlined  sidebar__icons">
                  more_time
                </span>
                {!isCollapsed && (
                  <div className="sidebar__hide">
                    <p>Horarios</p>
                  </div>
                )}
              </NavLink>
            </>
          )}

          {/* Enlaces comunes como Especialidades o Consultas (fuera del ternario) */}

          {/* Botón Cerrar Sesión */}
          <NavLink
            className={`sidebar__element ${isCollapsed ? "sidebar__element--collapsed" : ""}`}
            onClick={handleLogout}
          >
            <span className="material-symbols-outlined icons__cancel">
              cancel
            </span>
            {!isCollapsed && <p>Cerrar Sesión</p>}
          </NavLink>
        </ul>
      </aside>
    </div>
  );
}

export default SidebarResponsive;
