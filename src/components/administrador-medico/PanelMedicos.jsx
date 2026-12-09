import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import DialogEditMed from "./DialogEditMed";
import { useNavigate } from "react-router-dom";
import DialogMedRegister from "./DialogMedRegister";

function useFetchMedicos({ reloadMedicos }) {
  const [medicos, setMedicos] = useState([]);

  useEffect(() => {
    const getMedicosBd = async () => {
      const resultMedico = await fetch(
        "http://localhost/pruebaServidor/getMedicos.php",
      );

      const resposive = await resultMedico.json();
      setMedicos(resposive.data);
    };

    getMedicosBd();
  }, [reloadMedicos]);

  return { medicos };
}

function PanelMedicos() {
  const [reloadMedicos, setReloadMedicos] = useState(false);
  const { medicos } = useFetchMedicos({ reloadMedicos });
  const [medicoSelectEdit, setMedicoSelectEdit] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [openDialogRegistro, setOpenDialogRegistro] = useState(false);
  const [notificacion, setNotificacion] = useState(null);

  const [paginaActual, setPaginaActual] = useState(1);
  const usuariosPorPagina = 8;

  // Cálculos de paginación
  const totalPaginas = Math.max(
    1,
    Math.ceil(medicos.length / usuariosPorPagina),
  );
  const paginaSegura = Math.min(paginaActual, totalPaginas);
  const indiceInicio = (paginaSegura - 1) * usuariosPorPagina;
  const usuariosVisibles = medicos.slice(
    indiceInicio,
    indiceInicio + usuariosPorPagina,
  );

  const navigate = useNavigate();

  const handleEditMed = (medico) => {
    console.log("medico para editar", medicoSelectEdit);
    setMedicoSelectEdit(medico);
    setOpenDialog(true);
  };

  const hadleOpenFormRegister = () => {
    setOpenDialogRegistro(true);
  };

  const handleDelete = async (idUser) => {
    console.log(idUser);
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
          body: JSON.stringify({ idUser: idUser }), // ✅ enviar como objeto
        },
      );

      const result = await response.json();
      if (result.success) {
        navigate("/administrador/medicos");
        setReloadMedicos((prev) => !prev);
      }
    } catch (error) {
      console.error("Error al enviar datos:", error);
    }
  };

  return (
    <div className="className">
      <h1 className="titulosPrincipales">Médicos Registrados</h1>
      <table className="tableUser">
        <thead>
          <tr>
            <th>Cédula</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Correo</th>
            <th>Fecha de Nacimiento</th>
            <th>Teléfono</th>
            <th>Especialidad</th>
            <th>Editar</th>
            <th>Eliminar</th>
          </tr>
        </thead>
        <tbody>
          {usuariosVisibles.map((med) => (
            <tr key={med.id_usuario ?? med.cedula}>
              <td data-label="Cédula">{med.cedula}</td>
              <td data-label="Nombre">{med.nombre}</td>
              <td data-label="Apellido">{med.apellido}</td>
              <td data-label="Correo">{med.email}</td>
              <td data-label="Fecha de Nacimiento">{med.fecha_nacimiento}</td>
              <td data-label="Teléfono">{med.telefono}</td>
              <td data-label="Especialidad">{med.nombreEsp}</td>
              <td data-label="Editar">
                <span
                  onClick={() => handleEditMed(med)}
                  className="material-symbols-outlined icon__edit"
                >
                  edit
                </span>
              </td>
              <td data-label="Eliminar">
                <span
                  onClick={() => handleDelete(med.id_usuario)}
                  className="material-symbols-outlined icons__delete"
                >
                  delete
                </span>
              </td>
            </tr>
          ))}
        </tbody>
        {/* <tbody>
          {usuariosVisibles.map((med) => (
            <tr>
              <td>{med.cedula}</td>
              <td>{med.nombre}</td>
              <td>{med.apellido}</td>
              <td>{med.email}</td>
              <td>{med.fecha_nacimiento}</td>
              <td>{med.telefono}</td>
              <td>{med.nombreEsp}</td>
              <td>
                <span
                  onClick={() => handleEditMed(med)}
                  class="material-symbols-outlined icon__edit"
                >
                  edit
                </span>
              </td>
              <td>
                <span
                  onClick={() => handleDelete(med.id_usuario)}
                  class="material-symbols-outlined icons__delete"
                >
                  delete
                </span>
              </td>
            </tr>
          ))}
        </tbody> */}
        <tfoot>
          <tr>
            <td data-label="Total">Total</td>
            <td data-label="Usuarios">{medicos.length}</td>
            <td data-label="Acción">
              <button className="butonAgregar" onClick={hadleOpenFormRegister}>
                Agregar Medico
              </button>
            </td>
          </tr>
        </tfoot>
      </table>

      {medicos.length > 0 && (
        <div className="paginacionCitas">
          <button
            type="button"
            disabled={paginaSegura === 1}
            onClick={() => setPaginaActual((prev) => Math.max(1, prev - 1))}
          >
            Anterior
          </button>

          <span>
            Página {paginaSegura} de {totalPaginas} ({medicos.length} médicos)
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

      {notificacion && (
        <div className={`alerta alerta-${notificacion.tipo}`}>
          <span>{notificacion.texto}</span>
        </div>
      )}

      <dialog className="dialogRegistro" open={openDialog}>
        <DialogEditMed
          medico={medicoSelectEdit}
          closeDialog={() => setOpenDialog(false)}
          refreshMedicos={() => setReloadMedicos((prev) => !prev)}
          setNotificacion={setNotificacion}
        />
      </dialog>

      <dialog className="dialogRegistro" open={openDialogRegistro}>
        <DialogMedRegister
          closeDialogResg={() => setOpenDialogRegistro(false)}
          refreshMedicos={() => setReloadMedicos((prev) => !prev)}
          setNotificacion={setNotificacion}
        />
      </dialog>
    </div>
  );
}

export default PanelMedicos;
