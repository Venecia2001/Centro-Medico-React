import { useState, useEffect } from "react";

export function useEspecialidades() {
  const [especialidades, setEspecialidades] = useState([]);

  useEffect(() => {
    const getEspecialidades = async () => {
      try {
        const response = await fetch(
          "http://localhost/pruebaServidor/especialidades.php",
        );
        const result = await response.json();
        setEspecialidades(result.data);
      } catch (error) {
        console.error("Error cargando especialidades:", error);
      }
    };

    getEspecialidades();
  }, []);

  return { especialidades };
}
