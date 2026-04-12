import React from "react";
import "./header.css";
import { Link } from "react-router-dom";
import miImagen from "./imagenes/luna.png";
import { useAuth } from "../context/controlSesiones";

function Header() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout(); // Llama a la función del contexto
    navigate("/"); // Redirige al usuario al inicio
  };

  return (
    <nav className="nabvarPrincipal">
      <div className="logotipo">
        <img src={miImagen} alt="imagen" width={90} height={90} />
        <Link className="nombreHeader" to="/">
          Dra. Luna
        </Link>
      </div>

      <div className="enlaces">
        <ul>
          <li>
            <Link to="/">Inicio</Link>
          </li>
          <li>
            {!user ? (
              <>
                <Link to="/inicioSesion">Inicio Sesion</Link>
              </>
            ) : (
              <p></p>
            )}
          </li>
          <li>
            {user ? (
              <>
                <Link to="/consultas">Consultas</Link>
              </>
            ) : (
              <p></p>
            )}
          </li>

          <li>
            <Link to="/">Especialidades</Link>
          </li>
          <li>
            <Link to="/servicios">Servicios</Link>
          </li>
          <li>
            {!user ? (
              <>
                <Link to="/registros">Registrarse</Link>
              </>
            ) : (
              <p></p>
            )}
          </li>
          <li>
            <Link to="/entretenimiento">Entretenimiento</Link>
          </li>
          <li>
            {user ? (
              <>
                <button onClick={handleLogout} className="btn-logout">
                  Cerrar Sesión
                </button>
              </>
            ) : (
              <p></p>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Header;
