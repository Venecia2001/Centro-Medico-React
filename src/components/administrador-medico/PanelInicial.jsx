import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../../context/controlSesiones";
import { useNavigate } from "react-router-dom";

function useFetchPacientes({ tipoMensaje }) {
  const [usuariosRegistrados, setUsuariosRegistrados] = useState([]);

  useEffect(() => {
    const getUser = async () => {
      const responsiveUser = await fetch(
        "http://localhost/pruebaServidor/getUser.php",
      );

      const result = await responsiveUser.json();
      if (result.success) {
        setUsuariosRegistrados(result.data);
      }
    };

    getUser();
  }, [tipoMensaje]);

  return { usuariosRegistrados };
}

function PanelInicial() {
  const [usurioEspecifico, setUsuarioEspecifico] = useState([]);
  const [open, setOpen] = useState(false);
  const [openDialogRegistro, setOpenDialogRegisto] = useState(false);
  const [mensaje, setMensaje] = useState(null);
  const [tipoMensaje, setTipoMensaje] = useState(null);

  const { user } = useAuth();
  const { usuariosRegistrados } = useFetchPacientes({ tipoMensaje });
  const navigate = useNavigate();

  console.log(usuariosRegistrados);

  useEffect(() => {
    // Si no hay mensaje, no hacemos nada
    if (!mensaje) return;

    // Creamos el temporizador (ej: 3000 ms = 3 segundos)
    const timer = setTimeout(() => {
      setMensaje(null); // Limpia el estado
    }, 5000);

    return () => clearTimeout(timer);
  }, [mensaje]); // Se ejecuta cada vez que cambia mensaje

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const {
    register: registerUser,
    handleSubmit: handleSubmiUser,
    watch: watchRegister,
    formState: { errors: errorsRegistro },
  } = useForm();

  const handleEditUser = (cedula) => {
    setOpen(true);
    const usuarioEncontrado = usuariosRegistrados.find(
      (user) => user.cedula === cedula,
    );

    if (usuarioEncontrado) {
      setUsuarioEspecifico(usuarioEncontrado);

      reset({
        id_usuario: usuarioEncontrado.id_usuario,
        cedula: usuarioEncontrado.cedula,
        nombre: usuarioEncontrado.nombre,
        apellido: usuarioEncontrado.apellido,
        email: usuarioEncontrado.email,
        telefono: usuarioEncontrado.telefono,
        fechaNacimiento: usuarioEncontrado.fecha_nacimiento,
        password: usuarioEncontrado.passwordd,
        rol: usuarioEncontrado.nombre_rol,
      });
    }
  };

  useEffect(() => {
    console.log("open cambió:", open);
  }, [open]);

  const enviarEdit = async (data) => {
    try {
      const response = await fetch(
        "http://localhost/pruebaServidor/editUser.php",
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
        setMensaje("✅ Los datos del Usuario fueron actualizados con exito.");
        setTipoMensaje("success");
        setOpen(false);
        navigate("/administrador");
      }
    } catch (error) {
      setMensaje(result.message);
      setTipoMensaje("success");
      console.error("Error al enviar datos:", error);
    }
  };

  const cerrarDialog = () => {
    setOpen(false);
  };

  const handleDelete = async (idUser) => {
    const confirmar = confirm("¿Estás seguro de eliminar este registro?");

    if (!confirmar) {
      return; // cancela la operación
    }

    try {
      const response = await fetch(
        "http://localhost/pruebaServidor/eliminarUser.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ idUsuario: idUser }), // ✅ enviar como objeto
        },
      );

      const result = await response.json();
      if (result.success) {
        setMensaje("✅ El registro fue elimindo de forma exitosa");
        setTipoMensaje("success");
        navigate("/administrador");
      }
    } catch (error) {
      setMensaje("❌ Ocurrió un error al eliminar el usuario");
      setTipoMensaje("error");
      console.error("Error al enviar datos:", error);
    }
  };

  const enviarRegistro = async (data) => {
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
        setMensaje("✅ Usuario registrado correctamente");
        setTipoMensaje("success"); //  esto hace que el useEffect vuelva a cargar los usuarios
        setOpenDialogRegisto(false);
      }
    } catch (error) {
      console.error("Error al enviar datos:", error);
    }
  };

  const closeDialog = () => {
    setOpenDialogRegisto(false);
  };

  const openDialog = () => {
    setOpenDialogRegisto(true);
  };

  return (
    <div className="divPrincipalPanelInicial">
      <h1 className="titulosPrincipales">Bienvenido {user?.nombre}</h1>
      <table className="tableUser">
        <thead>
          <tr>
            <th>Cédula</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Correo</th>
            <th>Fecha de Nacimiento</th>
            <th>Teléfono</th>
            <th>Rol</th>
            <th>Editar</th>
            <th>Eliminar</th>
          </tr>
        </thead>
        <tbody>
          {usuariosRegistrados.map((user) => (
            <tr>
              <td>{user.cedula}</td>
              <td>{user.nombre}</td>
              <td>{user.apellido}</td>
              <td>{user.email}</td>
              <td>{user.fecha_nacimiento}</td>
              <td>{user.telefono}</td>
              <td>{user.nombre_rol}</td>
              <td>
                <span
                  onClick={() => handleEditUser(user.cedula)}
                  class="material-symbols-outlined icon__edit"
                >
                  edit
                </span>
              </td>
              <td>
                <span
                  onClick={() => handleDelete(user.id_usuario)}
                  class="material-symbols-outlined icons__delete"
                >
                  delete
                </span>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td>Total </td>
            <td>{usuariosRegistrados.length}</td>
            <td>
              <button className="butonAgregar" onClick={openDialog}>
                Agregar Usuario
              </button>
            </td>
          </tr>
        </tfoot>
      </table>

      {mensaje && (
        <div
          className={
            tipoMensaje === "success" ? "alert-success" : "alert-error"
          }
        >
          {mensaje}
        </div>
      )}

      <dialog className="dialogEdicion" open={open}>
        <h2>Modulo Editar Usuarios</h2>

        <form action="" onSubmit={handleSubmit(enviarEdit)}>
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
            {...register("rol", {
              required: "Debe seleccionar un rol",
            })}
          >
            <option value="paciente">Paciente</option>
            <option value="Admin">admin</option>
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
        <button type="button" onClick={cerrarDialog}>
          Cerrar
        </button>
      </dialog>

      <dialog className="dialogRegistro" open={openDialogRegistro}>
        <div className="divDialogRegistro">
          <form
            action=""
            onSubmit={handleSubmiUser(enviarRegistro)}
            className="formRegistroUser"
          >
            <h2>Registrate</h2>

            <input
              placeholder="Cédula"
              type="text"
              {...registerUser("cedula", {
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

            {errorsRegistro.cedula && <p>{errorsRegistro.cedula.message}</p>}

            <input
              placeholder="Nombre"
              type="text"
              {...registerUser("nombre", {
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
              {...registerUser("apellido", {
                required: "El apellido es obligatorio",
                minLength: {
                  value: 3,
                  message: "Debe tener al menos 3 caracteres",
                },
              })}
            />

            {errorsRegistro.nombre && <p>{errorsRegistro.nombre.message}</p>}
            <input
              type="email"
              placeholder="Correo electrónico"
              {...registerUser("email", {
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
            {errorsRegistro.email && <p>{errorsRegistro.email.message}</p>}

            <input
              placeholder="telefono"
              type="number"
              {...registerUser("telefono", {
                required: "Debe registrar un numero de contacto",
                minLength: {
                  value: 6,
                  message: "Mínimo 11 caracteres",
                },
              })}
            />

            {errorsRegistro.telefono && (
              <p>{errorsRegistro.telefono.message}</p>
            )}

            <input
              type="date"
              {...registerUser("fechaNacimiento", {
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
            {errorsRegistro.fechaNacimiento && (
              <p>{errorsRegistro.fechaNacimiento.message}</p>
            )}

            <input
              type="password"
              placeholder="Contraseña"
              {...registerUser("password", {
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
            {errorsRegistro.password && (
              <p>{errorsRegistro.password.message}</p>
            )}

            <input
              type="password"
              placeholder="Repetir contraseña"
              {...registerUser("confirmPassword", {
                required: "Debe repetir la contraseña",
                validate: (value) =>
                  value === watchRegister("password") ||
                  "Las contraseñas no coinciden",
              })}
            />

            {errorsRegistro.confirmPassword && (
              <p>{errorsRegistro.confirmPassword.message}</p>
            )}

            <button className="enviar" type="submit">
              Registrar
            </button>
          </form>
          <button className="btn_close" type="button" onClick={closeDialog}>
            X{" "}
          </button>
        </div>
      </dialog>
    </div>
  );
}

export default PanelInicial;
