import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/controlSesiones";

function useCitasEspecificas({ user, reflest }) {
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
      <table className="tableUser">
        <thead>
          <tr>
            <th>№</th>
            <th>Cedula Paciente</th>
            <th>Nombre de Paciente</th>
            <th>CedulaMedico</th>
            <th>Medico</th>
            <th>fecha</th>
            <th>Hora</th>
            <th>Terminos</th>
            <th>Estado</th>
            <th>Cancelar</th>
            <th>Consignar</th>
          </tr>
        </thead>
        <tbody>
          {citasMedico &&
            citasMedico.map((cita) => (
              <tr key={cita.id_consulta}>
                <td>{cita.id_consulta}</td>
                <td>{cita.cedulaMedcio}</td>
                <td>
                  {cita.nombre_paciente} {cita.apellido_paciente}{" "}
                </td>
                <td>{cita.cedulaPaciente}</td>
                <td>Dr.{cita.nombre}</td>
                <td>{cita.fecha}</td>
                <td>{cita.hora}</td>
                <td>{cita.terminos}</td>
                <td>{cita.estado}</td>
                <td>
                  <span
                    class="material-symbols-outlined icons__cancel"
                    onClick={() =>
                      actualizarCita(cita.id_consulta, "cancelado")
                    }
                  >
                    cancel
                  </span>
                </td>
                <td>
                  <span
                    class="material-symbols-outlined icons__check"
                    onClick={() =>
                      actualizarCita(cita.id_consulta, "realizada")
                    }
                  >
                    check_circle
                  </span>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default CitasEspecificas;
