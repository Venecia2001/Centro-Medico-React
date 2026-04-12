import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { SesionProvider } from "./context/controlSesiones.jsx";

createRoot(document.getElementById("root")).render(
  <SesionProvider>
    <App />
  </SesionProvider>,
);
