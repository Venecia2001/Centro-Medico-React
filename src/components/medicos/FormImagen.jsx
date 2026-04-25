import React, { useState } from "react";
import { useForm } from "react-hook-form";
import "./medicosRol.css";

function FormImagen({ idUsuario, onFotoActualizada }) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  const [cargando, setCargando] = useState(false);

  // Observar el campo de foto para mostrar una previsualización
  const fotoSeleccionada = watch("foto_perfil");

  const subirImagen = async (data) => {
    setCargando(true);

    // 1. Crear el objeto FormData (necesario para archivos)
    const formData = new FormData();
    formData.append("id_usuario", idUsuario);
    formData.append("foto_perfil", data.foto_perfil[0]); // El primer archivo del FileList

    try {
      const response = await fetch(
        "http://localhost/pruebaServidor/subirFotoPerfil.php",
        {
          method: "POST",
          // IMPORTANTE: No pongas Headers de Content-Type. El navegador lo hace solo.
          body: formData,
        },
      );

      const result = await response.json();

      if (result.success) {
        alert("¡Foto actualizada!");
        if (onFotoActualizada) onFotoActualizada(result.nuevaUrl);
      } else {
        alert("Error: " + result.message);
      }
    } catch (error) {
      console.error("Error en la petición:", error);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="contenedor_subir_foto">
      <h3>Actualizar Foto de Perfil</h3>

      <form onSubmit={handleSubmit(subirImagen)}>
        {/* Previsualización simple */}
        {fotoSeleccionada && fotoSeleccionada[0] && (
          <div className="preview">
            <img
              src={URL.createObjectURL(fotoSeleccionada[0])}
              alt="Vista previa"
              style={{ width: "100px", height: "100px", borderRadius: "50%" }}
            />
          </div>
        )}

        <input type="hidden" {...register("idUsuario")} />

        <input
          type="file"
          accept="image/*"
          {...register("foto_perfil", {
            required: "Selecciona una imagen primero",
            validate: {
              size: (files) => files[0]?.size < 2000000 || "Máximo 2MB",
              type: (files) =>
                ["image/jpeg", "image/png"].includes(files[0]?.type) ||
                "Solo JPG o PNG",
            },
          })}
        />

        {errors.foto_perfil && (
          <p style={{ color: "red" }}>{errors.foto_perfil.message}</p>
        )}

        <button type="submit" disabled={cargando} className="btnCargarNewFoto">
          {cargando ? "Subiendo..." : "Subir Foto"}
        </button>
      </form>
    </div>
  );
}

export default FormImagen;
