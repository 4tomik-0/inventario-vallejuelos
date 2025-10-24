import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import Sidebar from "../components/layout/Sidebar";
import { User, Mail, Shield, Calendar, CheckCircle, XCircle, LogOut } from "lucide-react";

export default function Perfil() {
  const [usuario, setUsuario] = useState(null);
  const [open, setOpen] = useState(true);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const cargarPerfil = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/auth/perfil", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsuario(res.data);
      } catch {
        setError("⚠️ No se pudo cargar el perfil");
      } finally {
        setCargando(false);
      }
    };
    if (token) cargarPerfil();
    else setCargando(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    window.location.href = "/";
  };

  if (cargando)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
        <p className="animate-pulse text-gray-400">Cargando perfil...</p>
      </div>
    );

  if (error)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
        <p className="text-red-400 mb-4">{error}</p>
        <button
          onClick={handleLogout}
          className="bg-red-500/20 hover:bg-red-500/40 text-red-300 px-4 py-2 rounded-lg transition-all"
        >
          Volver al inicio
        </button>
      </div>
    );

  if (!usuario) return null;

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#020617] via-[#1e1b4b] to-[#312e81] text-white">
      <Sidebar open={open} setOpen={setOpen} />

      <motion.main
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={`flex-1 transition-all duration-500 ${
          open ? "ml-[240px]" : "ml-[70px]"
        } p-8`}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto bg-white/10 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-xl p-8"
        >
          <div className="flex flex-col items-center mb-8">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-600 flex items-center justify-center text-3xl font-extrabold shadow-lg">
              {usuario.nombre.charAt(0).toUpperCase()}
            </div>
            <h2 className="mt-4 text-2xl font-bold">{usuario.nombre}</h2>
            <p className="text-white/70 text-sm">{usuario.email}</p>
          </div>

          <div className="space-y-4 text-white/80">
            <div className="flex items-center gap-3">
              <Shield className="text-indigo-400" size={18} />
              <p>
                <span className="font-semibold text-white">Rol:</span>{" "}
                {usuario.rol?.nombre || "Sin rol asignado"}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Calendar className="text-indigo-400" size={18} />
              <p>
                <span className="font-semibold text-white">Fecha de registro:</span>{" "}
                {new Date(usuario.createdAt).toLocaleDateString("es-ES")}
              </p>
            </div>

            <div className="flex items-center gap-3">
              {usuario.activo ? (
                <CheckCircle className="text-green-400" size={18} />
              ) : (
                <XCircle className="text-red-400" size={18} />
              )}
              <p>
                <span className="font-semibold text-white">Estado:</span>{" "}
                {usuario.activo ? "Activo" : "Pendiente de aprobación"}
              </p>
            </div>
          </div>

          <motion.button
            whileHover={{
              scale: 1.05,
              background:
                "linear-gradient(90deg, rgba(239,68,68,1) 0%, rgba(190,24,93,1) 100%)",
            }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="mt-10 flex items-center justify-center gap-2 w-full bg-red-600/80 hover:bg-red-700 py-2 rounded-lg font-semibold text-white shadow-lg"
          >
            <LogOut size={18} /> Cerrar sesión
          </motion.button>
        </motion.div>
      </motion.main>
    </div>
  );
}
