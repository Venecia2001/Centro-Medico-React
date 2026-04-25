import React from "react";
import { useParams } from "react-router-dom";
import responseEspecialidades from "../mocks/result_especialidades.json";
import noResponseEsp from "../mocks/no_result_esp.json";
import { useEspecialidades } from "./administrador-medico/hookUse/useEspecialidades";
import { Link } from "react-router-dom";
import { useAuth } from "../context/controlSesiones";

function DetallesEspecialidad() {
  // const listEsp = responseEspecialidades.diccionario_especialidades;
  // const {especialidad} = useEspecialidades()
  const { especialidad } = useParams(); // Este es el nombre que viene de la URL
  const { especialidades } = useEspecialidades(); // Traes la lista de la DB
  const {user} = useAuth()

  const especialidadEncontrada = especialidades.find(
    (esp) => esp.nombre === especialidad,
  );

  if (especialidades.length === 0) {
    return <div>Cargando información...</div>;
  }

  if (!especialidadEncontrada) {
    return <div>La especialidad "{especialidad}" no fue encontrada.</div>;
  }

  // const filtroEspecialidad = () => {
  //   return listEsp.filter((esp) => {
  //     return esp.nombre === especialidad;
  //   });
  // };

  // const resultfiltrado = filtroEspecialidad();

  return (
    <div className="detallesDeLaEspecialidad">
      <div className="InfoEspecialidad">
        <div className="apartadoInformacion">
          <h1>{especialidadEncontrada.nombre}</h1>
          <p className="descripcionEspecialdiad">
            {especialidadEncontrada.descripcion}
          </p>
          <h3 className="costoEspecialidad">
            Costo:{" "}
            <strong className="precio">${especialidadEncontrada.costo}</strong>
          </h3>
          {
            user ? (
          <Link
            to={`/consultas/${especialidadEncontrada.id_especialidad}`}
            className="botonConsultasConDatos"
          >
            Agendar Consulta
          </Link>
            ):(
              <p></p>
            )

          }
         
        </div>
        <div className="apartadoImg">
          <img
            src={`http://localhost/pruebaServidor/${especialidadEncontrada.foto_relac}`}
            alt=""
          />
        </div>
      </div>
    </div>
  );
}

export default DetallesEspecialidad;
