import React, { useContext, useEffect, useState } from "react";
import "./header.css";
import { Link } from "react-router-dom";
import { useAuth } from "../context/controlSesiones";
import { useNavigate } from "react-router-dom";
import AuthModal from "./AuthModal";

export default function SeccionInicio() {
  const handleContador = () => {
    setContador(contador + 1);
  };
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Tu lógica de Auth real

  useEffect(() => {
    if (user) {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false); // Importante para cuando cierren sesión
    }
  }, [user]);

  const handleAgendaClick = () => {
    if (isLoggedIn) {
      navigate("/consultas");
    } else {
      setIsModalOpen(true);
    }
  };

  console.log(user);

  return (
    <div className="secccionPrimera">
      <div className="MensajeBienvenida">
        <h3>
          Especialista en Traumatología, Cardiología, Neurología... Sin duda tu
          mejor Opcion.... <strong className="NombreEspecial"></strong>
        </h3>

        {/* <Link
          className="buttonAgendar"
          to={"/consultas"}
          onClick={handleContador}
        >
          Agenda tu Cita 
        </Link> */}
        {/* Botón de tu imagen */}
        <button className=" buttonAgendar" onClick={handleAgendaClick}>
          Agenda tu Cita
        </button>

        <AuthModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onLogin={() => navigate("/inicioSesion")}
          onRegister={() => navigate("/registros")}
        />
      </div>

      <div className="divImgRefenciaPrincipal"></div>
    </div>
  );
}
