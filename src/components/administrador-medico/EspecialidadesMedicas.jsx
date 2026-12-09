import React, { useState } from "react";
import { useEspecialidades } from "./hookUse/useEspecialidades";
import { useForm } from "react-hook-form";

function EspecialidadesMedicas() {
  const { especialidades } = useEspecialidades();
  const [openDialogEsp, setOpenDialogEsp] = useState(false);
  const [openDialogEspEdit, setOpenDialogEspEdit] = useState(false);
  const [fotoPrevia, setFotoPrevia] = useState(null);

  const [paginaActual, setPaginaActual] = useState(1);
  const especialidadesPorPagina = 5;

  // Cálculos de paginación
  const totalPaginas = Math.max(
    1,
    Math.ceil(especialidades.length / especialidadesPorPagina),
  );
  const paginaSegura = Math.min(paginaActual, totalPaginas);
  const indiceInicio = (paginaSegura - 1) * especialidadesPorPagina;
  const especialidadesVisibles = especialidades.slice(
    indiceInicio,
    indiceInicio + especialidadesPorPagina,
  );

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const {
    register: registerEsp,
    handleSubmit: handleSubmitEsp,
    reset: resetEsp,
    watch: watchEsp,
    formState: { errors: errorsEsp },
  } = useForm();

  const openDialog = () => {
    setOpenDialogEsp(true);
  };

  const cerrarDialog = () => {
    setOpenDialogEsp(false);
  };

  const cerrarDialogEdit = () => {
    setOpenDialogEspEdit(false);
  };

  const handleEditEsp = (esp) => {
    resetEsp({
      id_especialidad: esp.id_especialidad,
      nombre: esp.nombre,
      descripcionEsp: esp.descripcion,
      costoEsp: esp.costo,
    });
    setFotoPrevia(esp.foto_relac);
    setOpenDialogEspEdit(true);
  };

  // const enviarRegistro = async (data) => {
  //   const peticionRegistro = await fetch(
  //     "http://localhost/pruebaServidor/crearEsp.php",
  //     {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify(data),
  //     },
  //   );

  //   const respuesta = await peticionRegistro.json();
  //   if (respuesta.success) {
  //     window.location.reload();
  //   }
  // };

  const enviarRegistroWithPhoto = async (data) => {
    // 1. Creamos el objeto FormData
    const formData = new FormData();

    // 2. Agregamos los campos de texto del formulario
    // (Asumiendo que 'data' trae: nombre, descripcion, etc.)
    formData.append("nombre", data.nombre);
    formData.append("descripcion", data.descripcionEsp);
    formData.append("costo", data.costoEsp);

    // 3. Agregamos la foto
    // Nota: data.foto[0] es porque los inputs tipo file devuelven una lista
    if (data.fotoEsp && data.fotoEsp[0]) {
      formData.append("fotoEsp", data.fotoEsp[0]);
    }

    try {
      const peticionRegistro = await fetch(
        "http://localhost/pruebaServidor/crearEsp.php",
        {
          method: "POST",
          // IMPORTANTE: Al usar FormData, NO debes poner el Header "Content-Type".
          // El navegador lo pondrá automáticamente con el "boundary" necesario.
          body: formData,
        },
      );

      const respuesta = await peticionRegistro.json();

      if (respuesta.success) {
        window.location.reload();
      }
    } catch (error) {
      console.error("Error al enviar:", error);
    }
  };

  const enviarEdicion = async (data) => {
    const formData = new FormData();

    // 2. Agregamos los campos de texto del formulario
    // (Asumiendo que 'data' trae: nombre, descripcion, etc.)
    formData.append("id_especialidad", data.id_especialidad);
    formData.append("nombre", data.nombre);
    formData.append("descripcion", data.descripcionEsp);
    formData.append("costo", data.costoEsp);

    // 3. Agregamos la foto
    // Nota: data.foto[0] es porque los inputs tipo file devuelven una lista
    if (data.fotoEsp && data.fotoEsp[0]) {
      formData.append("fotoEsp", data.fotoEsp[0]);
    }

    try {
      const peticionRegistro = await fetch(
        "http://localhost/pruebaServidor/editEspecialidades.php",
        {
          method: "POST",
          // IMPORTANTE: Al usar FormData, NO debes poner el Header "Content-Type".
          // El navegador lo pondrá automáticamente con el "boundary" necesario.
          body: formData,
        },
      );

      const respuesta = await peticionRegistro.json();

      if (respuesta.success) {
        window.location.reload();
      }
    } catch (error) {
      console.error("Error al enviar:", error);
    }
  };

  const handleDelete = async (id_esp) => {
    console.log(id_esp);
    const confirmar = confirm("¿Estás seguro de eliminar este registro?");

    if (!confirmar) {
      return; // cancela la operación
    }

    try {
      const response = await fetch(
        "http://localhost/pruebaServidor/deleteEspecialidad.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ idEsp: id_esp }), // enviar como objeto
        },
      );

      const result = await response.json();
      if (result.success) {
        window.location.reload();
      }
    } catch (error) {
      console.error("Error al enviar datos:", error);
    }
  };

  return (
    <div className="divPrincipalEspecialidades">
      <h2 className="titulosPrincipales">Especialidades</h2>

      <table className="tableUserEspecialidad">
        <thead>
          <tr>
            <th>N_Especialidad</th>
            <th>nombre</th>
            <th>costo</th>
            <th>Foto relacionada</th>
            <th>Editar</th>
            <th>Eliminar</th>
          </tr>
        </thead>
        <tbody>
          {especialidadesVisibles.map((esp) => (
            <tr key={esp.id_especialidad}>
              <td data-label="N_Especialidad">{esp.id_especialidad}</td>
              <td data-label="nombre">{esp.nombre}</td>
              <td data-label="costo">$ {esp.costo}</td>
              <td data-label="Foto relacionada">
                <img
                  src={`http://localhost/pruebaServidor/${esp.foto_relac}`}
                  alt="foto"
                  style={{
                    width: "90px",
                    height: "90px",
                    borderRadius: "5%",
                  }}
                />
              </td>
              <td data-label="Editar">
                <span
                  onClick={() => handleEditEsp(esp)}
                  className="material-symbols-outlined icon__edit"
                >
                  edit
                </span>
              </td>
              <td data-label="Eliminar">
                <span
                  onClick={() => handleDelete(esp.id_especialidad)}
                  className="material-symbols-outlined icons__delete"
                >
                  delete
                </span>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td data-label="Total">Total</td>
            <td data-label="Especialidades">{especialidades.length}</td>
            <td data-label="Acción">
              <button onClick={openDialog} className="botonAgregarEsp">
                Agregar Especialidad
              </button>
            </td>
          </tr>
        </tfoot>
      </table>

      {/* Controles de paginación */}
      {especialidadesVisibles.length > 0 && (
        <div className="paginacionCitas">
          <button
            type="button"
            disabled={paginaSegura === 1}
            onClick={() => setPaginaActual((prev) => Math.max(1, prev - 1))}
          >
            Anterior
          </button>

          <span>
            Página {paginaSegura} de {totalPaginas} (
            {especialidadesVisibles.length} especialidades)
          </span>

          <button
            type="button"
            disabled={paginaSegura === totalPaginas}
            onClick={() =>
              setPaginaActual((prev) => Math.min(totalPaginas, prev + 1))
            }
          >
            Siguiente
          </button>
        </div>
      )}

      <dialog className="dialogRegistro" open={openDialogEsp}>
        <h2>Registro De Especialidades</h2>
        <form action="" onSubmit={handleSubmit(enviarRegistroWithPhoto)}>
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
            placeholder="Descripcion"
            type="text"
            {...register("descripcionEsp", {
              required: "La descripcion es obligatoria",
              minLength: {
                value: 3,
                message: "Debe tener al menos 3 caracteres",
              },
            })}
          />

          {errors.descripcionEsp && <p>{errors.descripcionEsp.message}</p>}

          <label htmlFor="">Cargar Fotografia</label>
          <input
            type="file"
            accept="image/*"
            {...register("fotoEsp", {
              required: "Selecciona una imagen primero",
              validate: {
                size: (files) => files[0]?.size < 2000000 || "Máximo 2MB",
                type: (files) =>
                  ["image/jpeg", "image/png"].includes(files[0]?.type) ||
                  "Solo JPG o PNG",
              },
            })}
          />

          <input
            placeholder="costo"
            type="number"
            {...register("costoEsp", {
              required: "Debe registrar un numero de costo",
            })}
          />

          {errors.costoEsp && <p>{errors.costoEsp.message}</p>}

          <button className="enviar" type="submit">
            Registrar
          </button>
        </form>
        <button
          type="button"
          className="btnCancelDialogEdit"
          onClick={cerrarDialog}
        >
          X
        </button>
      </dialog>

      <dialog className="dialogRegistro" open={openDialogEspEdit}>
        <h2>Editar Especialidades</h2>
        <form action="" onSubmit={handleSubmitEsp(enviarEdicion)}>
          <input type="hidden" {...registerEsp("id_especialidad")} />
          <input
            placeholder="Nombre"
            type="text"
            {...registerEsp("nombre", {
              required: "El nombre es obligatorio",
              minLength: {
                value: 3,
                message: "Debe tener al menos 3 caracteres",
              },
            })}
          />
          {errorsEsp.nombre && <p>{errorsEsp.nombre.message}</p>}

          <input
            placeholder="Descripcion"
            type="text"
            {...registerEsp("descripcionEsp", {
              required: "La descripcion es obligatoria",
              minLength: {
                value: 3,
                message: "Debe tener al menos 3 caracteres",
              },
            })}
          />

          {errorsEsp.descripcionEsp && (
            <p>{errorsEsp.descripcionEsp.message}</p>
          )}

          {fotoPrevia && (
            <div>
              <p>Imagen actual:</p>
              <img
                src={`http://localhost/pruebaServidor/${fotoPrevia}`}
                alt="Vista previa"
                style={{ width: "100px", marginBottom: "10px" }}
              />
            </div>
          )}

          <input
            type="file"
            accept="image/*"
            {...registerEsp("fotoEsp", {
              validate: {
                size: (files) =>
                  !files[0] || files[0]?.size < 2000000 || "Máximo 2MB",
                type: (files) =>
                  !files[0] ||
                  ["image/jpeg", "image/png"].includes(files[0]?.type) ||
                  "Solo JPG o PNG",
              },
            })}
          />

          <input
            placeholder="costo"
            type="number"
            {...registerEsp("costoEsp", {
              required: "Debe registrar un numero de costo",
            })}
          />

          {errorsEsp.costoEsp && <p>{errorsEsp.costoEsp.message}</p>}

          <button className="enviar" type="submit">
            Editar
          </button>
        </form>
        <button
          type="button"
          onClick={cerrarDialogEdit}
          className="btnCancelDialogEdit"
        >
          X
        </button>
      </dialog>
    </div>
  );
}

export default EspecialidadesMedicas;
