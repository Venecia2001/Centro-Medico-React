import { useForm } from "react-hook-form";
import "./header.css";
import { useNavigate } from "react-router-dom";

function Registro() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  // const enviar = (data) => {
  //   console.log(data);
  // };

  const enviar = async (data) => {
    try {
      const response = await fetch(
        "http://localhost/pruebaServidor/registro.php",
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
        navigate("/inicioSesion");
      }
    } catch (error) {
      console.error("Error al enviar datos:", error);
    }
  };

  return (
    <div className="seccionForm hero-clinica patron-puntos">
      <div className="cuadrocompleto">
        <div className="RegistroUsuario">
          <form
            action=""
            onSubmit={handleSubmit(enviar)}
            className="formInicioSesion"
          >
            <div className="divInternoForm">
              <div className="CabazeraDeForm">
                <h2>Registrate</h2>
              </div>

              <div className="cajaImputForm">
                <label for="nombre">Cédula</label>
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
              </div>
              <div className="cajaImputForm">
                <label for="nombre">Nombre</label>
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
              </div>
              <div className="cajaImputForm">
                <label for="apellido">Apellido</label>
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
              </div>
              <div className="cajaImputForm">
                <label for="email">Correo electrónico</label>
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
              </div>
              <div className="cajaImputForm">
                <label for="telefono">Teléfono</label>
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
              </div>
              <div className="cajaImputForm">
                <label for="fechaNacimiento">Fecha de nacimiento</label>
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
                {errors.fechaNacimiento && (
                  <p>{errors.fechaNacimiento.message}</p>
                )}
              </div>
              <div className="cajaImputForm">
                <label for="password">Contraseña</label>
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
              </div>
              <div className="cajaImputForm">
                <label for="confirmPassword">Repetir contraseña</label>
                <input
                  type="password"
                  placeholder="Repetir contraseña"
                  {...register("confirmPassword", {
                    required: "Debe repetir la contraseña",
                    validate: (value) =>
                      value === watch("password") ||
                      "Las contraseñas no coinciden",
                  })}
                />

                {errors.confirmPassword && (
                  <p>{errors.confirmPassword.message}</p>
                )}
              </div>
              <div className="cajaButtonForm">
                <button className="enviar" type="submit">
                  Registrarse
                </button>
              </div>
            </div>
          </form>
        </div>

        <div className="cuadroWithImg">
          <p></p>
        </div>
      </div>
    </div>
  );
}

export default Registro;
