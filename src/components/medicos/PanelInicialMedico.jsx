import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/controlSesiones";
import { useForm } from "react-hook-form";
import DialogEditMed from "../administrador-medico/DialogEditMed";
import FormImagen from "./FormImagen";
import { useCitasEspecificas } from "./CitasEspecificas.jsx";

function useFetchMedicos({ userId, reloadMedicos, fotoUrl }) {
  const [medico, setMedico] = useState();

  useEffect(() => {
    const getMedicosBd = async () => {
      const resultMedico = await fetch(
        "http://localhost/pruebaServidor/getMedicoLogueado.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ id_medico: userId }),
        },
      );

      const resposive = await resultMedico.json();
      if (resposive.success) {
        setMedico(resposive.medico);
      }
    };

    getMedicosBd();
  }, [reloadMedicos, fotoUrl]);

  return { medico };
}

function PanelInicialMedico() {
  const { user } = useAuth();
  const [reloadMedicos, setReloadMedicos] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [notificacion, setNotificacion] = useState(null);
  const [fotoUrl, setFotoUrl] = useState("ruta/inicial/foto.jpg");
  const { medico } = useFetchMedicos({
    userId: user?.id,
    reloadMedicos,
    fotoUrl,
  });

  const { citasMedico } = useCitasEspecificas({ user, reflest: reloadMedicos });

  console.log("citasMedico", citasMedico);

  const openDialogEdit = () => {
    setOpenDialog(true);
  };

  const actualizarFotoEnPadre = (nuevaRuta) => {
    console.log("El hijo me avisó que la nueva ruta es:", nuevaRuta);
    setFotoUrl(nuevaRuta); // Esto hace que el Padre se vuelva a renderizar con la nueva foto
  };

  console.log("esto trae medico", medico);

  if (!medico) {
    return <div>Cargando datos del médico...</div>;
  }

  return (
    <div>
      <h2 className="tituloPrincipalHorario">Datos Especialista</h2>
      <div className="divCentralDatosMedico">
        <div className="Datos DatosPersonales">
          <h2>Datos Personales</h2>
          <ul className="ulCentral">
            <li className="itenMedico">
              <strong>Cedula:</strong> {medico[0].cedula}
            </li>
            <li className="itenMedico">
              <strong>Nombre: </strong> {medico[0].nombre}
            </li>
            <li className="itenMedico">
              <strong>Apellido: </strong> {medico[0].apellido}
            </li>
            <li className="itenMedico">
              <strong>Telefono: </strong>
              {medico[0].telefono}
            </li>
            <li className="itenMedico">
              <strong>Email: </strong>
              {medico[0].email}
            </li>
            <li className="itenMedico">
              <strong>Fecha de Nacimiento: </strong>{" "}
              {medico[0].fecha_nacimiento}
            </li>
            <li className="itenMedico">
              {" "}
              <strong>Especialidad: </strong> {medico[0].nombreEsp}
            </li>
            <li className="itenMedico">
              <strong>Contraseña: </strong>
              {medico[0].passwordd}
            </li>
            <li>
              <button className="btnEditDatos" onClick={openDialogEdit}>
                Editar
              </button>
            </li>
          </ul>
          {/* {notificacion && (
            <div className="notificacion">
              <p>{notificacion}</p>
            </div>
          )} */}
        </div>
        <div className="Datos DatosAdicionales">
          <div className="divSecundario divCargarFoto">
            <div className="espacioFormImagen">
              {/* Mostramos la foto usando el estado */}
              {/* <img
              src={`http://localhost/pruebaServidor/${fotoUrl}`}
              alt="Perfil"
              width={150}
            /> */}

              {/* 3. Pasamos la función al hijo a través de una Prop */}
              <FormImagen
                idUsuario={user?.id}
                onFotoActualizada={actualizarFotoEnPadre}
              />
            </div>

            <div className="FotoUsuarioLogueado">
              <h3>Foto Perfil</h3>
              <img
                src={`http://localhost/pruebaServidor/${medico[0].fotoPerfil}`}
                alt="imagenBd"
                style={{ width: "120px", height: "120px", borderRadius: "50%" }}
              />
            </div>
          </div>
          <div className="divSecundario divDatosAdicionales tarjeta-citas-historicas">
            <div className="zona-titulo">
              <h3>Citas Solicitadas</h3>
              <span>Registro total acumulado</span>
            </div>

            <div className="zona-numero">
              <span className="contador">{citasMedico.length}</span>
            </div>
          </div>
        </div>

        <dialog className="dialogGeneral" open={openDialog}>
          <DialogEditMed
            medico={medico[0]}
            closeDialog={() => setOpenDialog(false)}
            refreshMedicos={() => setReloadMedicos((prev) => !prev)}
            setNotificacion={setNotificacion}
          />
        </dialog>
      </div>
    </div>
  );
}

export default PanelInicialMedico;
