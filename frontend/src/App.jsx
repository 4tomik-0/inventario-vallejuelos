import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// 🧱 Páginas principales
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Productos from "./pages/Productos";
import Entradas from "./pages/Entradas";
import Salidas from "./pages/Salidas";
import Usuarios from "./pages/Usuarios";
import Reportes from "./pages/Reportes";
import Configuracion from "./pages/Configuracion";
import Register from "./pages/Register";
import SolicitudesPendientes from "./pages/SolicitudesPendientes";
import Perfil from "./pages/Perfil";
import SobreNosotros from "./pages/SobreNosotros";

//reportes individuales
import ReporteEntradas from "./pages/reportes/ReporteEntradas";
import ReporteSalidas from "./pages/reportes/ReporteSalidas";

// 🔒 Ruta protegida
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* 🔓 RUTAS PÚBLICAS */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 🔒 RUTAS PROTEGIDAS (todas comparten Sidebar) */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/productos"
          element={
            <ProtectedRoute>
              <Productos />
            </ProtectedRoute>
          }
        />
        <Route
        path="/perfil"
        element={
        <ProtectedRoute>
          <Perfil />
          </ProtectedRoute>
        }
        />
        <Route
          path="/entradas"
          element={
            <ProtectedRoute>
              <Entradas />
            </ProtectedRoute>
          }
        />
        <Route
          path="/salidas"
          element={
            <ProtectedRoute>
              <Salidas />
            </ProtectedRoute>
          }
        />
        <Route
          path="/usuarios"
          element={
            <ProtectedRoute>
              <Usuarios />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/solicitudes"
          element={
            <ProtectedRoute>
              <SolicitudesPendientes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reportes"
          element={
            <ProtectedRoute>
              <Reportes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reportes/entradas"
          element={
            <ProtectedRoute>
              <ReporteEntradas />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reportes/salidas"
          element={
            <ProtectedRoute>
              <ReporteSalidas />
            </ProtectedRoute>
          }
        />
        <Route
          path="/configuracion"
          element={
            <ProtectedRoute>
              <Configuracion />
            </ProtectedRoute>
          }
        />

        <Route
        path="/sobre-nosotros"
        element={
        <ProtectedRoute>
          <SobreNosotros />
          </ProtectedRoute>}
          /> 
          
      </Routes>
    </Router>
  );
}
