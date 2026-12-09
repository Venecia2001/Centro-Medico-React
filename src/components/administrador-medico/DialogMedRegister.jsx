import React, { useState } from "react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function useEspecialidades() {
  const [especialidades, setEspecialidades] = useState([]);

  useEffect(() => {
    const getEspecialidades = async () => {
      const response = await fetch(
        "http://localhost/pruebaServidor/especialidades.php",
      );

      const result = await response.json();
      if (result.success) {
        setEspecialidades(result.data);
      }
    };

    getEspecialidades();
  }, []);

  return { especialidades };
}

function DialogMedRegister({
  closeDialogResg,
  refreshMedicos,
  setNotificacion,
}) {
  const { especialidades } = useEspecialidades();

  console.log("esto se monta solo cuando se abre?", especialidades);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      rolMedico: 3,
    },
  });

  const mostrarNotificacion = (tipo, texto) => {
    setNotificacion({ tipo, texto });
    setTimeout(() => {
      setNotificacion(null);
    }, 4000); // Desaparece a los 4 segundos
  };

  const enviarRegistro = async (data) => {
    try {
      const peticion = await fetch(
        "http://localhost/pruebaServidor/resgistroMed.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        },
      );

      const respuesta = await peticion.json();

      if (!peticion.ok || !respuesta.success) {
        mostrarNotificacion(
          "error",
          respuesta.message || "Error al registrar el médico.",
        );
        return;
      }

      refreshMedicos();
      closeDialogResg();
      mostrarNotificacion("exito", "Médico registrado con éxito.");
    } catch (error) {
      mostrarNotificacion("error", "No se pudo conectar con el servidor.");
    }
  };

  return (
    <div className="CuadroInternoResgistroMed">
      <form
        action=""
        onSubmit={handleSubmit(enviarRegistro)}
        className="formRegistroUser"
      >
        <h2>Registrate</h2>

        <input
          type="hidden"
          defaultValue={3}
          {...register("rolMedico", { valueAsNumber: true })}
        />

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

        {errors.nombre && <p>{errors.nombre.message}</p>}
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
        {errors.password && <p>{errors.password.message}</p>}

        <select
          {...register("id_especialidad", {
            required: "Debe seleccionar una Especialidad",
          })}
          className="selectEspecialidad"
        >
          <option value="">Selecciona Especilaidad</option>
          {especialidades.map((esp) => (
            <option value={esp.id_especialidad}>{esp.nombre}</option>
          ))}
        </select>

        <input
          type="password"
          placeholder="Repetir contraseña"
          {...register("confirmPassword", {
            required: "Debe repetir la contraseña",
            validate: (value) =>
              value === watch("password") || "Las contraseñas no coinciden",
          })}
        />

        {errors.confirmPassword && <p>{errors.confirmPassword.message}</p>}

        <button className="enviar" type="submit">
          Registrar
        </button>
      </form>

      <button type="button" className="btn_close" onClick={closeDialogResg}>
        X
      </button>
    </div>
  );
}

export default DialogMedRegister;
