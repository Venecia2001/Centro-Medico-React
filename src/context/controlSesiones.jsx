import { children, createContext, useState, useContext } from "react";

//ESTE ES EL QUE SE CONSUME
export const ControlDeSesiones = createContext();

//ESTE SE PROVEE
export function SesionProvider({ children }) {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("userData");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const login = (userData) => {
    setUser(userData); // Guardamos el usuario del JSON
    console.log("esto es lo que recibo y debo guardar en lS", userData);
    localStorage.setItem("userData", JSON.stringify(userData));
  };

  const logout = () => {
    // 1. Limpiamos el LocalStorage completamente (o solo las llaves de la sesión)
    localStorage.removeItem("userData");
    // 2. Limpiamos el estado de React para que la UI reaccione
    setUser(null);
  };

  return (
    <ControlDeSesiones.Provider
      value={{
        user,
        login,
        logout,
      }}
    >
      {children}
    </ControlDeSesiones.Provider>
  );
}

// Hook personalizado para usarlo fácilmente
export const useAuth = () => useContext(ControlDeSesiones);
