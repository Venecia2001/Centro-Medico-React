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
    <div className="secccionPrimera hero-clinica patron-puntos">
      <div className="divTextoBienvenida">
        <div className="MensajeBienvenida">
          <h1 className="tituloPrimero">
            <span> Tu salud </span> en manos de especialistas certificados
          </h1>
          <p>
            Atención médica en Traumatología, Cardiología, Neurología y más.
            Gestiona tus citas Ahora!.
          </p>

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
      </div>

      <div className="divImagenPrincipal">
        <div className="divImgRefenciaPrincipal"></div>
      </div>
    </div>
  );
}
