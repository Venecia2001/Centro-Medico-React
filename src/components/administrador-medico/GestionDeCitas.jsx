import React, { useEffect, useState } from "react";
import { useReducer } from "react";

const initialState = { count: 0 };

// function reducer(state, action) {
//   switch (action.type) {
//     case "incrementar":
//       return { count: state.count + 1 };
//     case "decrementar":
//       return { count: state.count - 1 };
//     case "reset":
//       return { count: 0 };
//     default:
//       throw new Error("Acción no reconocida");
//   }
// }

function useFectCitasMedicas({ refrest }) {
  const [citas, setCitas] = useState();

  useEffect(() => {
    const getCitasOnline = async () => {
      const responsiveCitas = await fetch(
        "http://localhost/pruebaServidor/citas.php",
      );

      const result = await responsiveCitas.json();
      if (result.success) {
        setCitas(result.citas);
      } else {
        console.error("Error al obtener citas:", result.message);
      }
    };

    getCitasOnline();
  }, [refrest]);

  return { citas };
}

function GestionDeCitas() {
  // const [state, dispatch] = useReducer(reducer, initialState);
  const [refrest, setReflest] = useState(false);
  const { citas } = useFectCitasMedicas({ refrest });

  console.log("esto es lo que tienen el fetch de citas medicas", citas);

  const handleStatus = async (id_cita) => {
    try {
      const peticionEdicion = await fetch(
        "http://localhost/pruebaServidor/editCitas.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ idCita: id_cita, nuevoEstado: "cancelado" }), // ✅ enviar como objeto
        },
      );

      const respuesta = await peticionEdicion.json();
      if (respuesta.success) {
        console.log("cita cancelada con exito");
        setReflest(true);
      }
    } catch (error) {
      console.error("Error al enviar datos:", error);
    }
  };

  return (
    <div className="gestionDeCitasMedicas">
      <h2>Citas Registradas</h2>

      <table className="tableUser">
        <thead>
          <tr>
            <th>N de cita</th>
            <th>Cedula Paciente</th>
            <th>Nombre de Paciente</th>
            <th>CedulaMedico</th>
            <th>Medico</th>
            <th>fecha</th>
            <th>Hora</th>
            <th>Terminos</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {citas &&
            citas.map((cita) => (
              <tr>
                <td>{cita.id_consulta}</td>
                <td>{cita.cedulaMedcio}</td>
                <td>{cita.nombre_paciente}</td>
                <td>{cita.cedulaPaciente}</td>
                <td>Dr.{cita.nombre}</td>
                <td>{cita.fecha}</td>
                <td>{cita.hora}</td>
                <td>{cita.terminos}</td>
                <td>{cita.estado}</td>
                <td>
                  <span
                    onClick={() => handleStatus(cita.id_consulta)}
                    class="material-symbols-outlined  sidebar__icons icons__cancel"
                  >
                    cancel
                  </span>
                </td>
              </tr>
            ))}
        </tbody>
      </table>

      {/* <h2>Cuenta: {state.count}</h2>
      <button onClick={() => dispatch({ type: "incrementar" })}>+</button>
      <button onClick={() => dispatch({ type: "decrementar" })}>-</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button> */}
    </div>
  );
}

export default GestionDeCitas;
