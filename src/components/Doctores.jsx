import React, { useEffect, useRef, useState, useMemo } from "react";
import responseDoctor from "../mocks/result_doctoes.json";
import noResponseDoctor from "../mocks/no_result.json";
import { Link } from "react-router-dom";
import { useEspecialidades } from "./administrador-medico/hookUse/useEspecialidades";
import { useNavigate } from "react-router-dom";
import AuthModal from "./AuthModal";
import { useAuth } from "../context/controlSesiones";

function useFetchMedicos() {
  const [medicos, setMedicos] = useState([]);
  const [notificacion, setNotificacion] = useState("");

  useEffect(() => {
    const fetchMedicos = async () => {
      const resultMedico = await fetch(
        "http://localhost/pruebaServidor/filtroMedicos.php",
      );

      const result = await resultMedico.json();
      if (result.success) {
        setMedicos(result.medicos ?? []);
        console.log(result);
      } else if (!result.success) {
        setNotificacion(result.message);
      }
    };

    fetchMedicos();
  }, []);

  return { medicos, notificacion };
}

function useSearch() {
  const [input, setInput] = useState("");
  const [error, setError] = useState(null);
  const isFirstInput = useRef(true);

  const { medicos, notificacion } = useFetchMedicos();

  console.log("esto es lo que trae medico", medicos);
  console.log("esto es lo que trae medico del mensaje", notificacion);

  useEffect(() => {
    if (isFirstInput.current) {
      isFirstInput.current = input === "";
      return;
    }

    if (input === "") {
      setError("no se puede buscar una medico con el input vacio");
      return;
    }

    if (input.length < 3) {
      setError("no se pueden hacer busquedas de menos de 3 caracteres");
      return;
    }

    setError(null);
  }, [input]);

  const medicosGet = medicos;
  const hasMedicos = medicosGet?.length > 0;

  const medicosAMostrar =
    input.length >= 3
      ? medicosGet.filter(
          (medico) =>
            medico.nombre.toLowerCase().includes(input.toLowerCase()) ||
            medico.especialidad.toLowerCase().includes(input.toLowerCase()),
        )
      : medicosGet;

  return { setInput, error, medicosAMostrar };
}

function Doctores() {
  const { setInput, error, medicosAMostrar } = useSearch();
  const [sort, setSort] = useState(false);
  const [especialidadId, setEspecialidadId] = useState("");
  const { especialidades } = useEspecialidades();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { user } = useAuth();

  const handleAgendaClick = (medico) => {
    if (user) {
      // Extraemos los datos del objeto que recibimos por parámetro
      const { id_especialidad, id_usuario } = medico;

      // Navegamos usando los datos capturados
      navigate(`/consultas/${id_especialidad}/${id_usuario}`);
    } else {
      // Si no hay usuario, abrimos el modal
      setIsModalOpen(true);
    }
  };

  const EspecialidadFiltro = (valor) => {
    setEspecialidadId(valor === "" ? "" : Number(valor));
  };

  const handleSort = () => {
    setSort(!sort);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // const data = new FormData(e.target);
    // const palabraBuscada = data.get("buscado");
    // console.log(palabraBuscada);
    console.log(input);
  };

  const handleChange = (event) => {
    const newQuery = event.target.value;
    setInput(newQuery);
  };

  // const filtroMedicos = sort
  //   ? [...medicosAMostrar].sort((a, b) =>
  //       a.especialidad.localeCompare(b.especialidad),
  //     )
  //   : medicosAMostrar;

  // const filtroOptimo = useMemo(() => {
  //   return sort
  //     ? [...medicosAMostrar].sort((a, b) =>
  //         a.especialidad.localeCompare(b.especialidad),
  //       )
  //     : medicosAMostrar;
  // }, [sort, medicosAMostrar]);

  const filtroOptimo = useMemo(() => {
    // 1. Empezamos con la lista original (medicosAMostrar ya viene filtrada por texto en useSearch?)
    let medicosProcesados = [...medicosAMostrar];

    // 2. Aplicamos filtro de Especialidad (si hay alguna seleccionada)
    if (especialidadId !== "") {
      medicosProcesados = medicosProcesados.filter(
        (m) => Number(m.id_especialidad) === Number(especialidadId),
      );
    }

    // 3. Aplicamos el Sort (ordenamiento)
    if (sort) {
      medicosProcesados.sort((a, b) =>
        a.especialidad.localeCompare(b.especialidad),
      );
    }

    return medicosProcesados;
  }, [sort, medicosAMostrar, especialidadId]); // Se recalcula si cambia el sort, la lista o la especialidad

  return (
    <div className="seccionMedicos">
      <section className="seccionCentralDoctores">
        <h2 className="tituloSeccionDoctores">Doctores Afiliados</h2>
        <div className="areaDeBuscador">
          <div className="divFormBusquedaFiltro">
            <form
              action=""
              className="formularioDeBusqueda"
              onSubmit={handleSubmit}
            >
              <div className="cajaTextoBusquea">
                <input
                  type="text"
                  name="buscado"
                  placeholder="Escribe un médico o especialidad..."
                  onChange={handleChange}
                />
                {/* <input type="checkbox" onChange={handleSort} checked={sort} /> */}
                <label class="etiqueta-sort">
                  <input type="checkbox" onChange={handleSort} checked={sort} />
                  Ordenar por especialidad
                </label>
              </div>
              <div className="cajaSelectFilter">
                <select
                  name=""
                  id=""
                  onChange={(e) => EspecialidadFiltro(e.target.value)}
                  value={especialidadId}
                >
                  <option value="">Filtrar por Especialidad</option>
                  <option value="">Todas las especialidades</option>
                  {especialidades.map((esp) => (
                    <option value={esp.id_especialidad}>{esp.nombre}</option>
                  ))}
                </select>
              </div>
            </form>
            <p>{error}</p>
          </div>
        </div>
        <div className="resultadosDoctores">
          {filtroOptimo.slice(0, 6).map((medico) => (
            <div className="CardDoctor" key={medico.id_usuario}>
              <div className="espacioImagenDr">
                <img
                  src={`http://localhost/pruebaServidor/${medico.fotoPerfil}`}
                  alt="fotografiaDoctor"
                />
              </div>
              <div className="descripcionDr">
                <h3>
                  {medico.nombre} {medico.apellido}{" "}
                </h3>
                <h4>{medico.especialidad}</h4>
                {/* 
                <Link
                  to={`/consultas/${medico.id_especialidad}/${medico.id_usuario}`}
                  className="btnLinkConsultas"
                >
                  Agendar Consulta
                </Link> */}
                <button
                  onClick={() => handleAgendaClick(medico)}
                  className="btnLinkConsultas"
                >
                  Agendar Consulta
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <AuthModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onLogin={() => navigate("/inicioSesion")}
        onRegister={() => navigate("/registros")}
      />
    </div>
  );
}

export default Doctores;
