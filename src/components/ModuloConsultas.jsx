import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/controlSesiones";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.min.css";
import { useParams } from "react-router-dom";

function useFetchEsp() {
  const [especialidades, setEspecialidades] = useState([]);

  useEffect(() => {
    fetch("http://localhost/pruebaServidor/especialidadesConMedicos.php")
      .then((res) => res.json())
      .then((data) => {
        setEspecialidades(data.data);
        console.log(data.data);
      });
  }, []);

  return { especialidades };
}

function useFetchMedicos(especialidadSeleccionada) {
  const [medicos, setMedicos] = useState([]);

  useEffect(() => {
    if (!especialidadSeleccionada) return;

    const fetchMedicos = async () => {
      const response = await fetch(
        "http://localhost/pruebaServidor/filtroMedicos.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            especialidad_id: Number(especialidadSeleccionada),
          }),
        },
      );

      const result = await response.json();
      setMedicos(result.medicos);
    };

    fetchMedicos();
  }, [especialidadSeleccionada]);

  return { medicos };
}

function useHorarioDeMedico({ medicoSelectForm }) {
  const [horarioEspecifico, setHorarioEspecifico] = useState(null);

  useEffect(() => {
    const getHorarios = async () => {
      const peticionHorarios = await fetch(
        "http://localhost/pruebaServidor/getHorarioEspecifico.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id_medico: Number(medicoSelectForm),
          }),
        },
      );
      const resutHorarios = await peticionHorarios.json();
      if (resutHorarios.success) {
        setHorarioEspecifico(resutHorarios.horarios);
      } else {
        console.error("Error al obtener horarios:", resutHorarios.message);
      }
    };

    getHorarios();
  }, [medicoSelectForm]);

  return { horarioEspecifico };
}

function ModuloConsultas() {
  const [mensaje, setMensaje] = useState(null);
  const [tipoMensaje, setTipoMensaje] = useState(null);
  const [horaSeleccionadaDispinible, setHoraSeleccionadaDispinible] =
    useState(false);

  const { especialidades } = useFetchEsp();
  const { user } = useAuth();
  const [medicoSeleccionado, setMedicoSeleccionado] = useState(null);

  const { id_especialidad, id_medico } = useParams();
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (id_especialidad) {
      setValue("especialidad", id_especialidad);
    }

    if (id_medico) {
      // Sincronizamos el estado local y el valor del formulario
      setMedicoSeleccionado(Number(id_medico));
      setValue("medicoSelect", id_medico);
    }
  }, [id_especialidad, id_medico, setValue]);

  const especialidadSeleccionada = watch("especialidad");
  const { medicos } = useFetchMedicos(especialidadSeleccionada);

  const medicoSelectForm = watch("medicoSelect");
  const { horarioEspecifico } = useHorarioDeMedico({ medicoSelectForm });
  const [fechaSeleccionada, setFechaSeleccionada] = useState(null);
  const [horasDisponibles, setHorasDisponibles] = useState([]);

  const diasDisponibles = horarioEspecifico?.map((h) => h.dia) || [];

  const horaSeleccionada = watch("hora");

  // Puedes usar useEffect para reaccionar al cambio
  useEffect(() => {
    const fechaOriginal = new Date(fechaSeleccionada);

    const fechaFormateada = fechaOriginal.toISOString().split("T")[0];

    // console.log(
    //   "La nueva hora es:",
    //   horaSeleccionada,
    //   medicoSelectForm,
    //   fechaFormateada,
    // );
    const getValidacionHoras = async () => {
      const response = await fetch(
        "http://localhost/pruebaServidor/validacionHorario.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            hora: horaSeleccionada, // Nueva variable enviada
            fecha: fechaFormateada,
            medico_id: medicoSelectForm, // Nueva variable enviada
          }),
        },
      );

      const result = await response.json();
      setHoraSeleccionadaDispinible(result.horaOcupada);
      if (result.success) {
        setTipoMensaje("error");
        setMensaje("❌ " + result.message);
      } else {
        setTipoMensaje("success");
        setMensaje("✅ " + result.message);
      }
    };

    getValidacionHoras();
  }, [horaSeleccionada]);

  useEffect(() => {
    if (!fechaSeleccionada) return;

    const diaSeleccionado = fechaSeleccionada.getDay();

    const horariosDelDia = (horarioEspecifico || []).filter(
      (h) => h.dia === diaSeleccionado,
    );

    const horas = [];

    horariosDelDia.forEach((h) => {
      let inicio = parseInt(h.hora_inicio.split(":")[0]);
      const fin = parseInt(h.hora_cese.split(":")[0]);

      for (let i = inicio; i < fin; i++) {
        if (i === 12) continue; // salta las 12
        const horaStr = `${i.toString().padStart(2, "0")}:00`;
        horas.push(horaStr);
      }
    });

    setHorasDisponibles(horas);
  }, [fechaSeleccionada, horarioEspecifico]);

  // useEffect(() => {
  //   if (!especialidadSeleccionada) return;

  //   const fetchMedicos = async () => {
  //     const response = await fetch(
  //       "http://localhost/pruebaServidor/filtroMedicos.php",
  //       {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify({
  //           especialidad_id: Number(especialidadSeleccionada),
  //         }),
  //       },
  //     );

  //     const result = await response.json();
  //     setMedicos(result.medicos);
  //   };

  //   fetchMedicos();
  // }, [especialidadSeleccionada]);

  // console.log("esto proviene de la respuesta del servidor del efect", medicos);

  const enviar = async (data) => {
    try {
      const response = await fetch(
        "http://localhost/pruebaServidor/registroConsultas.php",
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
        setMensaje("✅ Su cita fue registrada correctamente.");
        setTipoMensaje("success");
      } else {
        setMensaje("❌ " + result.message);
        setTipoMensaje("error");
      }
    } catch (error) {
      setMensaje("❌ Error de conexión con el servidor.");
      setTipoMensaje("error");
    }
  };

  return (
    <div className="ModuloCitas hero-clinica patron-puntos">
      <div className="cuadroFormDatosConsultas">
        <form action="" onSubmit={handleSubmit(enviar)}>
          <h2 className="tituloPrincipalCitas">Datos de Consulta Médica</h2>
          <div className="cajaFormConsulta">
            <h3>
              Cita para : {user?.nombre} {user?.apellido}
            </h3>
            <div className="terminosCondiciones">
              <label htmlFor="">Terminos y condiciones</label>
              <input
                type="checkbox"
                className="interuptor"
                {...register("terminos", {
                  required: "Es obligatorio aceptar terminos y condiciones",
                  value: true,
                })}
              />
              {errors.terminos && <p>{errors.terminos.message}</p>}
            </div>
            <input
              type="hidden"
              value={user && user?.id}
              {...register("idPaciente")}
            />
          </div>
          <div className="divInternoFormConsultas">
            <div className="EspacioEspMed">
              <div className="camposForm campoSelectEspecialidades">
                <h4 className="tituloSecundarioCitas">
                  Seleccione Especialidad
                </h4>
                <select
                  {...register("especialidad", {
                    required: "Debe seleccionar una especialidad",
                  })}
                  value={especialidadSeleccionada || ""}
                >
                  <option value="">-- Seleccione --</option>
                  {especialidades.map((esp) => (
                    <option value={esp.id_especialidad}>{esp.nombre}</option>
                  ))}
                </select>

                {errors.especialidad && <p>{errors.especialidad.message}</p>}

                <h4 className="tituloSecundarioCitas">
                  Seleccione el Medico de su Preferencia
                </h4>
                <input
                  type="hidden"
                  {...register("medicoSelect")}
                  value={medicoSeleccionado || ""}
                />
                <ul className="listaMedicos">
                  {medicos.map((medico) => (
                    <li
                      className={`listMedicoEsp ${
                        medicoSeleccionado === medico.id_usuario ? "activo" : ""
                      }`}
                      onClick={() => {
                        setMedicoSeleccionado(medico.id_usuario);
                        setValue("medicoSelect", medico.id_usuario);
                      }}
                    >
                      <div className="divInfoMedico">
                        <h3>
                          {medico.nombre} {medico.apellido}
                        </h3>
                        <h3>{medico.especialidad}</h3>
                      </div>
                      <div className="divFotoMedico">
                        <img
                          src={`http://localhost/pruebaServidor/${medico.fotoPerfil}`}
                          alt="foto"
                          width={75}
                          height={80}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
                {errors.medicoSelect && <p>{errors.medicoSelect.message}</p>}
              </div>

              {/* <div className="camposFormSelectMedico"></div> */}
            </div>

            <div className="espacioCalendarioHora">
              <div className="camposForm">
                <h4 className="tituloSecundarioCitas">Seleccione Fecha</h4>
                <input type="hidden" {...register("fecha")} />
                <Flatpickr
                  value={fechaSeleccionada}
                  onChange={(selectedDates) => {
                    const fecha = selectedDates[0];
                    setFechaSeleccionada(fecha);

                    const fechaFormateada = fecha.toISOString().split("T")[0];

                    setValue("fecha", fechaFormateada);
                  }}
                  options={{
                    inline: true,
                    dateFormat: "Y-m-d",
                    // 1. RESTRICCIÓN DE FECHAS PASADAS
                    minDate: "today",

                    disable: [
                      (date) => {
                        return !diasDisponibles.includes(date.getDay());
                      },
                    ],

                    onDayCreate: (dObj, dStr, fp, dayElem) => {
                      const day = dayElem.dateObj.getDay();

                      if (diasDisponibles.includes(day)) {
                        dayElem.classList.add("disponible");
                      }

                      if (!diasDisponibles.includes(day)) {
                        dayElem.classList.add("desable");
                      }
                      if (day === 1) {
                        dayElem.classList.add("lunes");
                      } else if (day === 2) {
                        dayElem.classList.add("martes");
                      } else if (day === 3) {
                        dayElem.classList.add("miercoles");
                      } else if (day === 4) {
                        dayElem.classList.add("jueves");
                      } else if (day === 5) {
                        dayElem.classList.add("viernes");
                      } else if (day === 6) {
                        dayElem.classList.add("sabado");
                      } else if (day === 0) {
                        dayElem.classList.add("domingo");
                      }
                    },
                  }}
                />
                {errors.fecha && <p>{errors.fecha.message}</p>}
              </div>
              <div className="camposForm">
                <select {...register("hora")}>
                  <option value="">Seleccione hora</option>
                  {horasDisponibles.map((hora, index) => (
                    <option key={index} value={hora}>
                      {hora}
                    </option>
                  ))}
                </select>
                {errors.hora && <p>{errors.hora.message}</p>}
              </div>

              <div className="camposForm campoDeSubmit">
                <button
                  disabled={horaSeleccionadaDispinible}
                  type="submit"
                  className={
                    horaSeleccionadaDispinible
                      ? "btn-deshabilitado"
                      : "btn-activo"
                  }
                >
                  Confirmar Consulta
                </button>
                {mensaje && (
                  <div
                    className={
                      tipoMensaje === "success"
                        ? "alert-success"
                        : "alert-error"
                    }
                  >
                    {mensaje}
                  </div>
                )}
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ModuloConsultas;
