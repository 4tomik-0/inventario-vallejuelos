import { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "../components/layout/Sidebar";
import { CheckCircle, XCircle, Users } from "lucide-react";

export default function SolicitudesPendientes() {
  const [usuarios, setUsuarios] = useState([]);
  const [roles, setRoles] = useState([]);
  const [mensaje, setMensaje] = useState("");
  const [tipoMensaje, setTipoMensaje] = useState("info");
  const [open, setOpen] = useState(true);
  const [token, setToken] = useState("");
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  // 🔹 Cargar token y usuario logueado
  useEffect(() => {
    const t = localStorage.getItem("token");
    const u = localStorage.getItem("usuario");
    if (t) setToken(t);
    if (u) setUsuario(JSON.parse(u));
    setCargando(false);
  }, []);

  const esAdmin = usuario?.rol === "admin" || usuario?.rol === "Administrador";

  // 🔹 Cargar usuarios pendientes y roles
  const cargarDatos = async () => {
    if (!token || !esAdmin) return;

    try {
      const [resUsuarios, resRoles] = await Promise.all([
        axios.get("http://localhost:4000/api/usuarios/pendientes", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axios.get("http://localhost:4000/api/roles", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      setUsuarios(resUsuarios.data);
      setRoles(resRoles.data);
    } catch (err) {
      console.error("❌ Error al cargar datos:", err.response?.data || err);
      mostrarMensaje("⚠️ Error al cargar usuarios o roles", "error");
    }
  };

  useEffect(() => {
    if (token && esAdmin) cargarDatos();
  }, [token, esAdmin]);

  // 🔹 Mostrar mensaje con animación
  const mostrarMensaje = (texto, tipo = "info") => {
    setMensaje(texto);
    setTipoMensaje(tipo);
    setTimeout(() => setMensaje(""), 3500);
  };

  // 🟢 Aprobar usuario
  const aprobar = async (id, rolId) => {
    try {
      await axios.put(
        `http://localhost:4000/api/usuarios/aprobar/${id}`,
        { rolId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      mostrarMensaje("✅ Usuario aprobado correctamente", "success");
      cargarDatos();
    } catch (error) {
      console.error("❌ Error al aprobar:", error);
      mostrarMensaje("⚠️ Error al aprobar usuario", "error");
    }
  };

  // 🔴 Rechazar usuario
  const rechazar = async (id) => {
    try {
      await axios.delete(
        `http://localhost:4000/api/usuarios/rechazar/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      mostrarMensaje("🚫 Usuario rechazado correctamente", "success");
      cargarDatos();
    } catch (error) {
      console.error("❌ Error al rechazar:", error);
      mostrarMensaje("⚠️ Error al rechazar usuario", "error");
    }
  };

  // 🕓 Pantalla de carga
  if (cargando) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
        <p className="text-gray-400 animate-pulse">Cargando...</p>
      </div>
    );
  }

  // 🚫 Si no es admin, lo redirigimos
  if (usuario && !esAdmin) {
    window.location.href = "/dashboard";
    return null;
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#020617] via-[#1e1b4b] to-[#312e81] text-white overflow-hidden">
      <Sidebar open={open} setOpen={setOpen} />

      <motion.main
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`flex-1 transition-all duration-500 ${
          open ? "ml-[240px]" : "ml-[70px]"
        } p-8 overflow-y-auto`}
      >
        <h1 className="text-3xl font-extrabold flex items-center gap-2 mb-6">
          <Users className="text-indigo-400" size={28} />
          Solicitudes de Ingreso
        </h1>

        {/* 🟢 Mensaje de notificación animado */}
        <AnimatePresence>
          {mensaje && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className={`text-center py-2 rounded-lg mb-6 font-medium ${
                tipoMensaje === "success"
                  ? "bg-green-500/10 text-green-300 border border-green-400/20"
                  : "bg-red-500/10 text-red-300 border border-red-400/20"
              }`}
            >
              {mensaje}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tabla */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white/10 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-xl overflow-hidden"
        >
          <table className="w-full text-sm text-white/80">
            <thead>
              <tr className="bg-white/5 text-left uppercase text-xs tracking-wide text-white/70 border-b border-white/10">
                <th className="p-3">#</th>
                <th className="p-3">Nombre</th>
                <th className="p-3">Correo</th>
                <th className="p-3">Rol a Asignar</th>
                <th className="p-3 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center p-6 text-white/60">
                    No hay solicitudes pendientes.
                  </td>
                </tr>
              ) : (
                usuarios.map((u, i) => (
                  <motion.tr
                    key={u.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="border-b border-white/10 hover:bg-white/5 transition-all"
                  >
                    <td className="p-3">{i + 1}</td>
                    <td className="p-3 font-medium text-white">{u.nombre}</td>
                    <td className="p-3 text-white/70">{u.email}</td>
                    <td className="p-3">
                      <select
                        id={`rol-${u.id}`}
                        className="bg-white/10 border border-white/20 rounded-lg text-white px-2 py-1 text-sm focus:ring-2 focus:ring-indigo-400"
                      >
                        {roles.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.nombre}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-3 text-center space-x-2">
                      <button
                        onClick={() => {
                          const rolId = document.getElementById(`rol-${u.id}`).value;
                          aprobar(u.id, rolId);
                        }}
                        className="inline-flex items-center gap-1 bg-green-500/20 hover:bg-green-500/40 text-green-300 px-3 py-1 rounded-lg text-xs transition-all"
                      >
                        <CheckCircle size={14} /> Aprobar
                      </button>
                      <button
                        onClick={() => rechazar(u.id)}
                        className="inline-flex items-center gap-1 bg-red-500/20 hover:bg-red-500/40 text-red-300 px-3 py-1 rounded-lg text-xs transition-all"
                      >
                        <XCircle size={14} /> Rechazar
                      </button>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </motion.div>
      </motion.main>
    </div>
  );
}
