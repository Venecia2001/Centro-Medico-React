import React from "react";
import { Link } from "react-router-dom";

function IntroduccionDoctores() {
  return (
    <div className="divInicialDoctoes hero-clinica patron-puntos">
      <div className="divCentradoInicialDoctores">
        <div
          className="divIntroEsp PresentacionDoctores"
          id="IntroduccionDoctores"
        >
          <h2>Especialistas</h2>
          <p>
            Contamos con un equipo de especialistas certificados, formados en
            las mejores instituciones y comprometidos con los estándares médicos
            más altos para tu seguridad y bienestar.
          </p>
          <Link className="buttonEnlace" to="/Directorio">
            Ver Directorio
          </Link>
        </div>

        <div className="divIntroEsp divImagenDePresentacion"></div>
      </div>
    </div>
  );
}

export default IntroduccionDoctores;
