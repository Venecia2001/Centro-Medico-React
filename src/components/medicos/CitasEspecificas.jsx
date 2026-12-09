import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/controlSesiones";

export function useCitasEspecificas({ user, reflest }) {
  const [citasMedico, setCitasMedico] = useState([]);

  useEffect(() => {
    const getCitasEspecificas = async () => {
      const peticionCitas = await fetch(
        "http://localhost/pruebaServidor/getCitasEspecificas.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ id_medico: user.id }),
        },
      );

      const respuestaPeticion = await peticionCitas.json();
      if (respuestaPeticion.success) {
        setCitasMedico(respuestaPeticion.consultas);
      }
    };

    getCitasEspecificas();
  }, [reflest]);

  return { citasMedico };
}

function CitasEspecificas() {
  const { user } = useAuth();
  const [reflest, setReflest] = useState(false);
  const { citasMedico } = useCitasEspecificas({ user, reflest });
  const [paginaActual, setPaginaActual] = useState(1);
  const citasPorPagina = 10;

  // Cálculos de paginación
  const totalPaginas = Math.max(
    1,
    Math.ceil(citasMedico.length / citasPorPagina),
  );
  const paginaSegura = Math.min(paginaActual, totalPaginas);
  const indiceInicio = (paginaSegura - 1) * citasPorPagina;
  const citasVisibles = citasMedico.slice(
    indiceInicio,
    indiceInicio + citasPorPagina,
  );

  const handleDelete = async (id_esp) => {};

  // const handleStatus = async (id_cita) => {
  //   try {
  //     const peticionEdicion = await fetch(
  //       "http://localhost/pruebaServidor/editCitas.php",
  //       {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify({ idCita: id_cita }), // ✅ enviar como objeto
  //       },
  //     );

  //     const respuesta = await peticionEdicion.json();
  //     if (respuesta.success) {
  //       console.log("cita cancelada con exito");
  //       setReflest(true);
  //     }
  //   } catch (error) {
  //     console.error("Error al enviar datos:", error);
  //   }
  // };

  // const handleRealizada = async (id_cita) => {
  //   try {
  //     const peticionEdicion = await fetch(
  //       "http://localhost/pruebaServidor/EditCitaRealizada.php",
  //       {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify({ idCita: id_cita }), // ✅ enviar como objeto
  //       },
  //     );

  //     const respuesta = await peticionEdicion.json();
  //     if (respuesta.success) {
  //       console.log("cita cancelada con exito");
  //       setReflest(true);
  //     }
  //   } catch (error) {
  //     console.error("Error al enviar datos:", error);
  //   }
  // };

  const actualizarCita = async (id_cita, estado) => {
    console.log(id_cita, estado);
    const confirmar = confirm(
      "¿Estás seguro de modificar el estado de esta cita?",
    );

    if (!confirmar) {
      return; // cancela la operación
    }
    try {
      const response = await fetch(
        `http://localhost/pruebaServidor/editCitas.php`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            idCita: id_cita,
            nuevoEstado: estado, // Enviamos el valor dinámico
          }),
        },
      );

      const respuesta = await response.json();

      if (respuesta.success) {
        console.log(`Cita actualizada a ${estado} con éxito`);
        setReflest((prev) => !prev);
      }
    } catch (error) {
      console.error("Error al enviar datos:", error);
    }
  };

  return (
    <div className="divCentralCitasEspecificas">
      <h2 className="tituloCentrado">Citas Registradas</h2>

      <div className="contenedorTablaUser">
        <table className="tableUser">
          <thead>
            <tr>
              <th>№</th>
              <th>Cédula Paciente</th>
              <th>Nombre de Paciente</th>
              <th>Cédula Médico</th>
              <th>Médico</th>
              <th>Fecha</th>
              <th>Hora</th>
              <th>Términos</th>
              <th>Estado</th>
              <th>Cancelar</th>
              <th>Consignar</th>
            </tr>
          </thead>
          <tbody>
            {citasMedico &&
              citasVisibles.map((cita) => {
                const esPendiente = cita.estado === "pendiente";

                return (
                  <tr key={cita.id_consulta}>
                    <td data-label="№">ID Cita:{cita.id_consulta}</td>
                    <td data-label="Cédula Paciente">{cita.cedulaPaciente}</td>
                    <td data-label="Nombre de Paciente">
                      {cita.nombre_paciente} {cita.apellido_paciente}
                    </td>
                    <td data-label="Cédula Médico">{cita.cedulaMedcio}</td>
                    <td data-label="Médico">Dr. {cita.nombre}</td>
                    <td data-label="Fecha">{cita.fecha}</td>
                    <td data-label="Hora">{cita.hora}</td>
                    <td data-label="Términos">{cita.terminos}</td>
                    <td data-label="Estado">{cita.estado}</td>
                    <td data-label="Cancelar">
                      <span
                        className={`material-symbols-outlined icons__cancel ${
                          !esPendiente ? "icon--disabled" : ""
                        }`}
                        aria-disabled={!esPendiente}
                        title={
                          esPendiente ? "Cancelar cita" : `Cita ${cita.estado}`
                        }
                        onClick={
                          esPendiente
                            ? () =>
                                actualizarCita(cita.id_consulta, "cancelado")
                            : undefined
                        }
                      >
                        cancel
                      </span>
                    </td>
                    <td data-label="Consignar">
                      <span
                        className={`material-symbols-outlined icons__check ${
                          !esPendiente ? "icon--disabled" : ""
                        }`}
                        aria-disabled={!esPendiente}
                        title={
                          esPendiente
                            ? "Marcar como realizada"
                            : `Cita ${cita.estado}`
                        }
                        onClick={
                          esPendiente
                            ? () =>
                                actualizarCita(cita.id_consulta, "realizada")
                            : undefined
                        }
                      >
                        check_circle
                      </span>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>

      {citasMedico.length > 0 && (
        <div className="paginacionCitas">
          <button
            type="button"
            disabled={paginaSegura === 1}
            onClick={() => setPaginaActual((prev) => Math.max(1, prev - 1))}
          >
            Anterior
          </button>

          <span>
            Página {paginaSegura} de {totalPaginas} ({citasMedico.length} citas)
          </span>

          <button
            type="button"
            disabled={paginaSegura === totalPaginas}
            onClick={() =>
              setPaginaActual((prev) => Math.min(totalPaginas, prev + 1))
            }
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}

export default CitasEspecificas;
