import { Navigate } from "react-router-dom";
import { useAuth } from "../context/controlSesiones";

// 1. IMPORTANTE: Recibir 'role' aquí
export const ProtectedRoute = ({ children, role }) => {
  const { user } = useAuth();

  // 2. Primero verificamos si el usuario existe
  if (!user) {
    return <Navigate to="/" />;
  }

  // 3. Si existe, verificamos si el rol coincide
  // Nota: Asegúrate de que la ruta sea user.user.role o simplemente user.role
  if (role && user.rol !== role) {
    return <Navigate to="/" />;
  }

  // 4. Si pasó ambas pruebas, mostramos el contenido
  return children;
};
