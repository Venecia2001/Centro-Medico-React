import React from "react";
import "./header.css";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { users } from "../mocks/usuarios.json";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/controlSesiones";

function InicioDeSesion() {
  const loginService = async (username, password) => {
    const resultato = await fetch(
      "http://localhost/pruebaServidor/controlSesiones.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username,
          password: password,
        }),
      },
    )
      .then((resp) => resp.json())
      .then((data) => {
        console.log(data);
        return data;
      });

    return resultato;
  };

  // Inicializamos react-hook-form
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm();
  const { login, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); // Llama a la función del contexto
    navigate("/"); // Redirige al usuario al inicio
  };

  // Esta función recibe los datos limpios de los inputs (data.username, data.password)
  const onSubmit = async (data) => {
    try {
      const response = await loginService(data.username, data.password);

      console.log("esto es lo que debuelve loginService", response);

      login(response.user); // Guardamos en el Contexto
      // navigate("/consultas"); // Redirigimos

      if (response.user.rol === 1) {
        navigate("/administrador");
      } else if (response.user.rol === 2) {
        navigate("/consultas");
      } else if (response.user.rol === 3) {
        navigate("/medico");
      }
    } catch (error) {
      // Si el servicio falla (usuario no encontrado en el JSON)
      // Mostramos el error directamente en el campo de password o como un error general
      setError("root", {
        message: "Credenciales inválidas. Revisa tu usuario o contraseña.",
      });
    }
  };

  return (
    <div className="fondoFormInicioSesion">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="formInicioSesionAparte"
      >
        <div className="divInternoForm">
          <div className="CabazeraDeForm">
            <h2 className="tituloFormInicioSesion">Inicio de Sesión</h2>

            <p>
              Inicia sesión para disfritar de todos los beneficios de esta
              plataforma de salud
            </p>
          </div>

          <div className="cajaImputForm">
            <label htmlFor="username">Nombre de usuario</label>
            <input
              {...register("username", {
                required: "El usuario es obligatorio",
              })}
              placeholder="User name"
            />
            {errors.username && (
              <p style={{ color: "red" }}>{errors.username.message}</p>
            )}
          </div>

          <div className="cajaImputForm">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              {...register("password", {
                required: "La contraseña es obligatoria",
              })}
              placeholder="Contraseña123"
            />
            {errors.password && (
              <p style={{ color: "red" }}>{errors.password.message}</p>
            )}
          </div>

          {errors.root && (
            <p style={{ color: "darkred" }}>{errors.root.message}</p>
          )}
          <div className="cajaButtonForm">
            <button type="submit">Iniciar Sesión</button>
            <Link to="/registros">No tienes una cuenta, crea una ahora!</Link>
          </div>
        </div>
      </form>
      <div>
        {user ? (
          <>
            {/* <p>Bienvenido, {user.username}</p> */}
            <button onClick={handleLogout} className="btn-logout">
              Cerrar Sesión
            </button>
          </>
        ) : (
          <p></p>
        )}
      </div>
    </div>
  );
}

export default InicioDeSesion;
