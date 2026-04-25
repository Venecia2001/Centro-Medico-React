import React from "react";

function AuthModal({ isOpen, onClose, onLogin, onRegister }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>
          &times;
        </button>

        <div className="modal-header">
          <h2 className="TituloPrincipalModal">¡Casi listo!</h2>
          <p className="parrafoDeExplicacion">
            Para agendar tu cita médica, necesitamos que te identifiques en
            nuestra plataforma.
          </p>
        </div>

        <div className="modal-body">
          <button className="btn-primary" onClick={onLogin}>
            Iniciar Sesión
          </button>
          <button className="btn-secondary" onClick={onRegister}>
            Crear una cuenta
          </button>
        </div>

        <div className="modal-footer"></div>
      </div>
    </div>
  );
}

export default AuthModal;
