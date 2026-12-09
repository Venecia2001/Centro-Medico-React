import React from "react";
import { Link } from "react-router-dom";
import { useEspecialidades } from "./administrador-medico/hookUse/useEspecialidades";

function Especialides() {
  const { especialidades } = useEspecialidades();

  console.log(especialidades);

  return (
    <div className="areaEspecialidades" id="especialidades">
      <h2 className="tituloPrincipal">Especialidades Médicas</h2>
      <section className="listEspecialidades">
        {especialidades &&
          especialidades.map((esp) => (
            <Link
              key={esp.id_especialidad}
              to={`/servicios/${esp.nombre}`}
              className="tarjEspecialidad"
            >
              <div className="imagenEspecialida">
                <img
                  src={`http://localhost/pruebaServidor/${esp.foto_relac}`}
                  alt="ImagenEspecialidad"
                />
              </div>
              <div className="nombreTitulo">
                <div className="titiloEsp">
                  <h3>{esp.nombre}</h3>
                </div>
              </div>
            </Link>
          ))}

        {/* <Link to="/servicios/Cardiología" className="tarjEspecialidad">
          {" "}
          <h3>Cardiologia</h3>{" "}
        </Link>
        <Link to="/servicios/Traumatología" className="tarjEspecialidad">
          {" "}
          <h3>Traumatologia</h3>{" "}
        </Link>
        <Link to="/servicios/Endocrinología" className="tarjEspecialidad">
          {" "}
          <h3>Endocrinología</h3>{" "}
        </Link> */}
      </section>
    </div>
  );
}

export default Especialides;
