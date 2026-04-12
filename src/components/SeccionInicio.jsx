import React, { useContext, useState } from "react";
import "./header.css";
import { Link } from "react-router-dom";
import { useAuth } from "../context/controlSesiones";

export default function SeccionInicio() {
  const handleContador = () => {
    setContador(contador + 1);
  };

  const { user } = useAuth();

  console.log(user);

  return (
    <div className="secccionPrimera">
      <div className="MensajeBienvenida">
        <h3>
          Especialista en Traumatología, Cardiología, Neurología... Sin duda tu
          mejor Opcion.... <strong className="NombreEspecial"></strong>
        </h3>

        <Link
          className="buttonAgendar"
          to={"/consultas"}
          onClick={handleContador}
        >
          Agenda tu Cita
        </Link>
      </div>

      <div className="divImgRefenciaPrincipal"></div>
    </div>
  );
}
