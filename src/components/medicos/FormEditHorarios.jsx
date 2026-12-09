import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

function FormEditHorarios({
  horarios,
  closeDialog,
  refresHorarios,
  setMensajeEdit,
}) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  console.log("esto es lo que llega al daialoif", horarios);

  useEffect(() => {
    if (horarios) {
      reset({
        id_horario: horarios.horario_id,
        dia: horarios.dia,
        hora_inicio: horarios.hora_inicio,
        hora_cese: horarios.hora_cese,
        estatus: horarios.estatus,
      });
    }
  }, [horarios]);

  const enviarEditHorarios = async (data) => {
    try {
      const response = await fetch(
        "http://localhost/pruebaServidor/editHorariosMedico.php",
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
        refresHorarios();
        console.log("Horario editado con éxito", result.message);
        setMensajeEdit(result.message);
        closeDialog();
      } else if (result.success === false) {
        console.error("Error al editar horario:", result.message);
        setMensajeEdit(result.message);
        closeDialog();
      }
    } catch (error) {
      console.error("Error al enviar datos:", error);
    }
  };

  return (
    <div>
      <h2>Editar datos del Medico</h2>
      <form action="" onSubmit={handleSubmit(enviarEditHorarios)}>
        <input type="hidden" {...register("id_horario")} />

        <select
          className="selectDeHorarios"
          {...register("dia", {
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

        <input
          type="time"
          {...register("hora_inicio", {
            required: "La hora es obligatoria",
          })}
        />
        {errors.hora_inicio && <p>{errors.hora_inicio.message}</p>}

        <input
          type="time"
          {...register("hora_cese", {
            required: "La hora es obligatoria",
          })}
        />
        {errors.hora_cese && <p>{errors.hora_cese.message}</p>}

        <select
          className="selectDeHorarios"
          {...register("estatus", {
            required: "Debe seleccionar una opcion",
          })}
        >
          <option value="">Seleccione un estatus</option>
          <option value="Activo">Activo</option>
          <option value="Inactivo">Inactivo</option>
        </select>

        <button className="enviar" type="submit">
          Editar
        </button>
      </form>
      <button
        type="button"
        onClick={closeDialog}
        className="btnCancelDialogEdit"
      >
        X
      </button>
    </div>
  );
}

export default FormEditHorarios;
