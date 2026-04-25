import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../../context/controlSesiones";
import FormEditHorarios from "./FormEditHorarios";

function useGetHorarios({ user, reflest }) {
  const [listHorarios, setListHorarios] = useState([]);

  useEffect(() => {
    const getHorarios = async () => {
      const consulta = await fetch(
        "http://localhost/pruebaServidor/getHorariosMedico.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ medico_relac: user.id }),
        },
      );

      const resultadoConsulta = await consulta.json();
      setListHorarios(resultadoConsulta);
    };

    getHorarios();
  }, [reflest]);

  return { listHorarios };
}

export default function Horarios_Medicos() {
  const { user } = useAuth();
  const [reflest, setReflestHorarios] = useState(false);
  const { listHorarios } = useGetHorarios({ user, reflest });
  const [horarioSelect, setHorarioSelect] = useState(null);
  const [dialogHorario, setDialogHorario] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      medico_relac: user?.id || "", // Asigna el ID aquí
    }, // otros campos...
  });

  const registerHours = async (data) => {
    try {
      const response = await fetch(
        "http://localhost/pruebaServidor/registroHorarios.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        },
      );

      const result = await response.json();
      if (result.success) {
        console.log("no pienses negativo y sigue trabajando");
        setReflestHorarios((prev) => !prev);
      }
    } catch (error) {
      console.error("Error al enviar datos:", error);
    }
  };

  const diasSemana = {
    1: "Lunes",
    2: "Martes",
    3: "Miércoles",
    4: "Jueves",
    5: "Viernes",
    6: "Sábado",
    0: "Domingo",
  };

  const editHorario = (horario) => {
    setHorarioSelect(horario);
    console.log("se selecciono para la edicion", horario);
    setDialogHorario(true);
  };

  const eliminarHorario = async (idHorarios) => {
    const confirmar = confirm("¿Estás seguro de eliminar este registro?");

    if (!confirmar) {
      return; // cancela la operación
    }
    const peticionEliminar = await fetch(
      "http://localhost/pruebaServidor/eliminarHorario.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id_horario: idHorarios }),
      },
    );

    const result = await peticionEliminar.json();
    if (result.success) {
      console.log("trabaja y suigue haiendolo");
      setReflestHorarios((prev) => !prev);
    }
  };

  return (
    <div className="contenedorCentral">
      <h2 className="tituloPrincipalHorario">Control de Horarios</h2>
      <div className="PanelPrincipalHorarios">
        <div className="PanelRegistroHorarios">
          <form action="" onSubmit={handleSubmit(registerHours)}>
            <label htmlFor="">Dr Actuante</label>
            <input type="hidden" {...register("medico_relac")} />
            <select
              name=""
              id=""
              className="selectDia"
              {...register("selectDias", {
                required: "Debe seleccionar un día",
                validate: (value) => value !== "" || "Selección obligatoria",
              })}
            >
              <option value="">Seleccione un Dia</option>
              <option value="1">Lunes</option>
              <option value="2">Martes</option>
              <option value="3">Miercoles</option>
              <option value="4">Jueves</option>
              <option value="5">Viernes</option>
              <option value="6">Sabado</option>
              <option value="0">Domingo</option>
            </select>

            {errors.selectDias && <p>{errors.selectDias.message}</p>}

            <label htmlFor="">Hora Inicio</label>
            <input
              className="inputHoras"
              type="time"
              {...register("horaInico")}
            />
            <label htmlFor="">Hora Cese</label>
            <input
              className="inputHoras"
              type="time"
              {...register("horaCese")}
            />

            <input type="submit" value={"Registrar"} className="enviar" />
          </form>
        </div>

        <div className="EspTableHorarios">
          <table className="tableUser">
            <thead>
              <th>N Horario</th>
              <th>Dia</th>
              <th>Hora de Inicio</th>
              <th>Hora de Salida</th>
              <th>Estado</th>
              <th>Editar</th>
              <th>Eliminar</th>
            </thead>
            <tbody>
              {listHorarios &&
                listHorarios.map((horario) => (
                  <tr key={horario.horario_id}>
                    <td>{horario.horario_id}</td>
                    <td>{diasSemana[horario.dia] || "No definido"}</td>
                    <td>{horario.hora_inicio}</td>
                    <td>{horario.hora_cese}</td>
                    <td>{horario.estatus}</td>
                    <td>
                      <span
                        onClick={() => editHorario(horario)}
                        class="material-symbols-outlined icon__edit"
                      >
                        edit
                      </span>
                    </td>
                    <td>
                      <span
                        onClick={() => eliminarHorario(horario.horario_id)}
                        class="material-symbols-outlined icons__delete"
                      >
                        delete
                      </span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      <dialog className="dialogRegistro" open={dialogHorario}>
        {horarioSelect ? (
          <FormEditHorarios
            horarios={horarioSelect}
            closeDialog={() => setDialogHorario(false)}
            refresHorarios={() => setReflestHorarios((prev) => !prev)}
          />
        ) : (
          <p>Cargando datos del horario...</p>
        )}
      </dialog>
    </div>
  );
}
