import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import SeccionInicio from "./components/SeccionInicio";
import Especialides from "./components/Especialides";
import Registro from "./components/Registro";
import EsperaEntretenimiento from "./components/EsperaEntretenimiento";
import DetallesFetch from "./components/DetallesFetch.JSX";
import ModuloConsultas from "./components/ModuloConsultas";
import Doctores from "./components/Doctores";
import DetallesEspecialidad from "./components/DetallesEspecialidad";
import Header from "./components/Header";
import InicioDeSesion from "./components/InicioDeSesion";
import { ProtectedRoute } from "./components/ProtectedRoute";
import AdminLayout from "./components/administrador-medico/AdminLayout";
import PanelInicial from "./components/administrador-medico/PanelInicial";
import { useAuth } from "./context/controlSesiones";
import GestionDeCitas from "./components/administrador-medico/GestionDeCitas";
import PacientesValidados from "./components/administrador-medico/PacientesValidados";
import PanelMedicos from "./components/administrador-medico/PanelMedicos";
import EspecialidadesMedicas from "./components/administrador-medico/EspecialidadesMedicas";
import MedicoLayout from "./components/medicos/MedicoLayout";
import PanelInicialMedico from "./components/medicos/PanelInicialMedico";
import CitasEspecificas from "./components/medicos/CitasEspecificas";
import Horarios_Medicos from "./components/medicos/Horarios_Medicos";
import Footer from "./components/Footer";
import IntroduccionDoctores from "./components/IntroduccionDoctores";
import HistorialConsultas from "./components/HistorialConsultas";

function App() {
  const { user } = useAuth();
  // console.log("se esta rededizando la prueba para ver que pasa ", user.rol);
  return (
    <BrowserRouter>
      {/* <Header /> */}
      {![1, 3].includes(user?.rol) && <Header />}

      <Routes>
        <Route
          path="/"
          element={
            <>
              <SeccionInicio />
              <Especialides />
              <IntroduccionDoctores />
            </>
          }
        />
        <Route
          path="/registros"
          element={
            <>
              <Registro />
            </>
          }
        />
        <Route
          path="/Directorio"
          element={
            <>
              <Doctores />
            </>
          }
        />
        <Route
          path="/entretenimiento"
          element={
            <>
              <EsperaEntretenimiento />
            </>
          }
        />
        <Route
          path="/historial"
          element={
            <>
              <HistorialConsultas />
            </>
          }
        />
        {/* <Route
          path="/entretenimiento"
          element={
            <ProtectedRoute role="admin">
              <EsperaEntretenimiento />
            </ProtectedRoute>
          }
        /> */}
        <Route
          path="/administrador"
          element={
            <ProtectedRoute role={1}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<PanelInicial />} />
          <Route path="citas" element={<GestionDeCitas />} />
          <Route path="usuarios" element={<PacientesValidados />} />
          <Route path="medicos" element={<PanelMedicos />} />
          <Route path="especialidades" element={<EspecialidadesMedicas />} />
        </Route>

        <Route
          path="/medico"
          element={
            <ProtectedRoute role={3}>
              <MedicoLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<PanelInicialMedico />} />
          <Route path="citas" element={<CitasEspecificas />} />
          <Route path="horarios" element={<Horarios_Medicos />} />
        </Route>

        <Route
          path="/pokemon/:name"
          element={
            <>
              <DetallesFetch />
            </>
          }
        />
        <Route
          path="/consultas/:id_especialidad?/:id_medico?"
          element={
            <>
              <ModuloConsultas />
            </>
          }
        />
        <Route
          path="/servicios/:especialidad"
          element={
            <>
              <DetallesEspecialidad />
            </>
          }
        />
        <Route
          path="/inicioSesion"
          element={
            <>
              <InicioDeSesion />
            </>
          }
        />
      </Routes>
      {![1, 3].includes(user?.rol) && <Footer />}
    </BrowserRouter>
  );
}

export default App;
