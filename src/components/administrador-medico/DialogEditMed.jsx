import React, { useState } from "react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useEspecialidades } from "./hookUse/useEspecialidades";

function DialogEditMed({
  medico,
  closeDialog,
  refreshMedicos,
  setNotificacion,
}) {
  const { especialidades } = useEspecialidades();

  const mostrarNotificacion = (tipo, texto) => {
    setNotificacion({ tipo, texto });
    setTimeout(() => {
      setNotificacion(null);
    }, 4000); // Desaparece a los 4 segundos
  };

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  useEffect(() => {
    if (medico) {
      reset({
        id_usuario: medico.id_usuario,
        cedula: medico.cedula,
        nombre: medico.nombre,
        apellido: medico.apellido,
        email: medico.email,
        telefono: medico.telefono,
        fechaNacimiento: medico.fecha_nacimiento,
        password: medico.passwordd,
        id_especialidad: medico.id_especialidad,
      });
    }
  }, [medico, especialidades]);

  const enviarEditMed = async (data) => {
    try {
      const response = await fetch(
        "http://localhost/pruebaServidor/editMedicos.php",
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
        refreshMedicos();
        mostrarNotificacion("exito", "Médico actualizado con éxito.");
        closeDialog();
      }
      if (!result.success) {
        mostrarNotificacion(
          "error",
          respuesta.message || "Error al actualizar datos del médico.",
        );
      }
    } catch (error) {
      console.error("Error al enviar datos:", error);
    }
  };

  return (
    <div className="CuadroInternoDialogEdit">
      <h2>Editar datos del Medico</h2>
      <form action="" onSubmit={handleSubmit(enviarEditMed)}>
        <input type="hidden" {...register("id_usuario")} />

        <input
          placeholder="Cédula"
          type="text"
          {...register("cedula", {
            required: "La cédula es obligatoria",
            pattern: {
              value: /^[0-9]+$/,
              message: "Solo se permiten números",
            },
            minLength: {
              value: 6,
              message: "Debe tener al menos 6 números",
            },
            maxLength: {
              value: 8,
              message: "No puede tener más de 8 números",
            },
          })}
        />

        {errors.cedula && <p>{errors.cedula.message}</p>}

        <input
          placeholder="Nombre"
          type="text"
          {...register("nombre", {
            required: "El nombre es obligatorio",
            minLength: {
              value: 3,
              message: "Debe tener al menos 3 caracteres",
            },
          })}
        />

        {errors.nombre && <p>{errors.nombre.message}</p>}

        <input
          placeholder="Apellido"
          type="text"
          {...register("apellido", {
            required: "El apellido es obligatorio",
            minLength: {
              value: 3,
              message: "Debe tener al menos 3 caracteres",
            },
          })}
        />

        {errors.apellido && <p>{errors.apellido.message}</p>}

        <input
          type="email"
          placeholder="Correo electrónico"
          {...register("email", {
            required: "El correo es obligatorio",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Correo electrónico inválido",
            },
            maxLength: {
              value: 100,
              message: "Máximo 100 caracteres",
            },
          })}
        />
        {errors.email && <p>{errors.email.message}</p>}

        <input
          placeholder="telefono"
          type="number"
          {...register("telefono", {
            required: "Debe registrar un numero de contacto",
            minLength: {
              value: 6,
              message: "Mínimo 11 caracteres",
            },
          })}
        />

        {errors.telefono && <p>{errors.telefono.message}</p>}

        <input
          type="date"
          {...register("fechaNacimiento", {
            required: "La fecha de nacimiento es obligatoria",
            validate: (value) => {
              const fechaIngresada = new Date(value);
              const hoy = new Date();

              // quitar hora para comparar solo fechas
              hoy.setHours(0, 0, 0, 0);

              return (
                fechaIngresada <= hoy ||
                "La fecha de nacimiento no puede ser futura"
              );
            },
          })}
        />
        {errors.fechaNacimiento && <p>{errors.fechaNacimiento.message}</p>}

        {/* <input type="hidden" {...register("rol")} /> */}

        <select
          {...register("id_especialidad", {
            required: "Debe seleccionar una Especialidad",
          })}
        >
          <option value="">Selecciona Especilaidad</option>
          {especialidades.map((esp) => (
            <option value={esp.id_especialidad}>{esp.nombre}</option>
          ))}
        </select>

        <input
          type="password"
          placeholder="Contraseña"
          {...register("password", {
            required: "La contraseña es obligatoria",
            pattern: {
              value: /^(?=.*[A-Z])(?=.*\d).{6,}$/,
              message: "Debe tener una mayúscula y un número",
            },
            minLength: {
              value: 6,
              message: "Mínimo 6 caracteres",
            },
          })}
        />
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

export default DialogEditMed;
