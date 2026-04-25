import React, { useState } from "react";
import "./header.css";
import { Link } from "react-router-dom";
import miImagen from "./imagenes/logoLuna-removebg-preview.png";
import { useAuth } from "../context/controlSesiones";
import { useNavigate } from "react-router-dom";
import { HashLink as Links } from "react-router-hash-link";

function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    // logout(); // Llama a la función del contexto
    // navigate("/"); // Redirige al usuario al inicio
    localStorage.removeItem("userData");

    // Opcional: Si quieres limpiar TODO (carrito, tablero, etc.) usas:
    // localStorage.clear();

    // 2. Redirigimos al inicio
    navigate("/", { replace: true });

    // 3. Limpiamos el estado global del contexto
    logout();
  };

  // 2. Función para cambiar el estado
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const NavItems = ({ user, handleLogout }) => (
    <>
      <li>
        <Link to="/" className="letraEnlace">
          Inicio
        </Link>
      </li>

      <li>
        <Links smooth className="letraEnlace" to="/#especialidades">
          Especialidades
        </Links>
      </li>
      <li>
        <Links smooth className="letraEnlace" to="/#IntroduccionDoctores">
          Médicos
        </Links>
      </li>
      {/* <li>
        <Link className="letraEnlace" to="/entretenimiento">
          Entretenimiento
        </Link>
      </li> */}

      {!user ? (
        <>
          <li>
            <Link className="letraEnlace" to="/registros">
              Registrarse
            </Link>
          </li>
          <li>
            <Link to="/inicioSesion" className="letraEnlace">
              Inicio Sesion
            </Link>
          </li>
        </>
      ) : (
        <>
          <li>
            <Link to="/consultas" className="letraEnlace">
              Consultas
            </Link>
          </li>
          <li>
            <Link className="letraEnlace" to="/historial">
              Historial Médico
            </Link>
          </li>
          <li>
            <button onClick={handleLogout} className="btn-logout letraEnlace">
              Cerrar Sesión
            </button>
          </li>
        </>
      )}
    </>
  );

  return (
    <nav className="nabvarPrincipal">
      <div className="logotipo">
        <img src={miImagen} alt="imagen" width={120} height={90} />
        <Link className="nombreHeader" to="/">
          Nova Luna
        </Link>
      </div>

      <div className="enlaces">
        <ul>
          <NavItems user={user} handleLogout={handleLogout} />
        </ul>
      </div>

      <div className="enlacesMovil">
        <button
          className={`menu-toggle ${isOpen ? "is-active" : ""}`}
          onClick={toggleMenu}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        <ul className={`nav-links ${isOpen ? "active" : ""}`}>
          <NavItems user={user} handleLogout={handleLogout} />
        </ul>
      </div>
    </nav>
  );
}

export default Header;
