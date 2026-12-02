import React, { useEffect, useState } from "react";
import { useAuth } from "../context/controlSesiones";

function useConsultasUser(estadoConsulta) {
  const [consultasUser, setConsultasUser] = useState(null);
  const { user } = useAuth();
  const idUser = user.id;

  useEffect(() => {
    if (!user?.id) return;

    const getConsultasMedicas = async (idUser) => {
      try {
        const peticion = await fetch(
          "http://localhost/pruebaServidor/getConsultasUser.php",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ id_usuario: user.id }), // Usamos user.id directamente
          },
        );

        if (!peticion.ok) throw new Error("Error en la respuesta del servidor");

        const resultConsulta = await peticion.json();

        if (resultConsulta.success) {
          setConsultasUser(resultConsulta.consultas);
        }
      } catch (error) {
        console.error("Error al obtener consultas:", error);
      }
    };

    getConsultasMedicas();
  }, [user?.id, estadoConsulta]);

  return { consultasUser };
}

function HistorialConsultas() {
  const [estadoConsulta, setEstadoConsulta] = useState(false);
  const { consultasUser } = useConsultasUser(estadoConsulta);

  console.log("estan son las consultas de ese paciente", consultasUser);

  const cancelarConsulta = async (idConsulta) => {
    console.log(idConsulta);

    const peticionCancelar = await fetch(
      "http://localhost/pruebaServidor/cancelarConsulta.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          consulta_id: Number(idConsulta),
        }),
      },
    );

    const result = await peticionCancelar.json();
    if (result.success) {
      setEstadoConsulta(true);
    }
  };

  return (
    <div className="historialDivPrincipal">
      <div className="cajaWithRegistros">
        <h2 className="TituloPrincipalHistorial">Consultas Recientes</h2>

        {consultasUser?.map((consulta) => (
          <div className="divConsultasPaciente">
            <div className="itenConsulta NombrePaciente">
              <div className="iconoRef">
                <span className="material-symbols-outlined">
                  account_circle
                </span>
              </div>
              <div className="infoRef">
                <h4
                  className="celda-nombre"
                  title={`${consulta.nombre_paciente} ${consulta.apellido_paciente}`}
                >
                  {consulta.nombre_paciente} {consulta.apellido_paciente}
                </h4>
              </div>
            </div>
            <div className="itenConsulta">
              <div className="iconoRef">
                <span className="material-symbols-outlined">
                  clinical_notes
                </span>
              </div>
              <div className="infoRef">
                <h4
                  className="celda-nombre"
                  title={`Dr. ${consulta.nombre} ${consulta.apellido}`}
                >
                  {" "}
                  Dr {consulta.nombre} {consulta.apellido}
                </h4>
              </div>
            </div>
            <div className="itenConsulta">
              <div className="iconoRef">
                <span className="material-symbols-outlined">
                  calendar_month
                </span>
              </div>
              <div className="infoRef">
                <h4>{consulta.fecha}</h4>
              </div>
            </div>
            <div className="itenConsulta">
              <div className="iconoRef">
                <span className="material-symbols-outlined">schedule</span>
              </div>
              <div className="infoRef">
                <h4>{consulta.hora}</h4>
              </div>
            </div>
            <div className="itenConsulta">
              <div className="iconoRef">
                <span className="material-symbols-outlined">
                  brightness_alert
                </span>
              </div>
              <div className="infoRef">
                <h4>{consulta.estado}</h4>
              </div>
            </div>
            <div className="itenConsulta itenEdit">
              <div className="iconoRef iconosDeEdit">
                {/* <span class="material-symbols-outlined">edit_calendar</span> */}
                <span className="material-symbols-outlined">edit_calendar</span>
              </div>
              <div className="infoRef infoDividida">
                {/* <span class="material-symbols-outlined">edit</span> */}
                <span
                  onClick={() => cancelarConsulta(consulta.id_consulta)}
                  className="material-symbols-outlined iconoCancelacion"
                >
                  cancel
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <dialog className="dialogReprogramarCita">
        <div className="divFormReprogramar">
          <h2>Cambia de fecha Pues Guacho</h2>
        </div>
      </dialog>
    </div>
  );
}

export default HistorialConsultas;
