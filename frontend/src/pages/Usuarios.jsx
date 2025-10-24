import { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { UserPlus, ShieldCheck, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import MainLayout from "../components/layout/MainLayout";

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [roles, setRoles] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [nuevoUsuario, setNuevoUsuario] = useState({
    nombre: "",
    email: "",
    password: "",
    rolId: "",
  });

  const token = localStorage.getItem("token");
  const usuario = JSON.parse(localStorage.getItem("usuario"));
  const esAdmin = usuario?.rol === "admin";

  const cargarDatos = async () => {
    try {
      const [resUsuarios, resRoles] = await Promise.all([
        axios.get("http://localhost:4000/api/usuarios", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axios.get("http://localhost:4000/api/roles", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);
      setUsuarios(resUsuarios.data);
      setRoles(resRoles.data);
    } catch (error) {
      console.error("❌ Error al cargar datos:", error);
      toast.error("Error al cargar usuarios o roles");
    }
  };

  useEffect(() => {
    if (token) cargarDatos();
  }, [token]);

  // 👤 Crear usuario (solo admin)
  const crearUsuario = async (e) => {
    e.preventDefault();
    if (!esAdmin) return toast.error("🚫 No tienes permisos para crear usuarios");
    try {
      await axios.post("http://localhost:4000/api/auth/register", nuevoUsuario);
      toast.success("Usuario registrado correctamente ✅");
      setModalOpen(false);
      setNuevoUsuario({ nombre: "", email: "", password: "", rolId: "" });
      cargarDatos();
    } catch (error) {
      console.error("❌ Error al crear usuario:", error);
      toast.error("Error al registrar usuario");
    }
  };

  // 🔒 Cambiar estado activo/inactivo (solo admin)
  const cambiarEstado = async (id, activo) => {
    if (!esAdmin) return toast.error("🚫 No tienes permisos para modificar usuarios");
    try {
      await axios.put(
        `http://localhost:4000/api/usuarios/${id}`,
        { activo: !activo },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(`Usuario ${!activo ? "activado" : "desactivado"} correctamente`);
      cargarDatos();
    } catch (error) {
      console.error("❌ Error al cambiar estado:", error);
      toast.error("Error al actualizar estado del usuario");
    }
  };

  // 🗑️ Eliminar usuario (solo admin)
  const eliminarUsuario = async (id) => {
    if (!esAdmin) return toast.error("🚫 No tienes permisos para eliminar usuarios");
    if (!confirm("¿Seguro que deseas eliminar este usuario?")) return;
    try {
      await axios.delete(`http://localhost:4000/api/usuarios/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("🗑️ Usuario eliminado");
      cargarDatos();
    } catch (error) {
      console.error("❌ Error al eliminar usuario:", error);
      toast.error("Error al eliminar usuario");
    }
  };

  return (
    <MainLayout
      title="👥 Gestión de Usuarios"
      subtitle="Control total de cuentas y roles del sistema"
    >
      {/* 🟢 Botón de creación solo visible para admin */}
      {esAdmin && (
        <div className="flex justify-between items-center mb-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => setModalOpen(true)}
            className="bg-gradient-to-r from-indigo-600 to-fuchsia-600 px-4 py-2 rounded-lg font-semibold shadow-lg hover:shadow-xl transition"
          >
            <UserPlus className="inline mr-2" /> Nuevo Usuario
          </motion.button>
        </div>
      )}

      {/* TABLA DE USUARIOS */}
      <div className="overflow-x-auto bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl border border-white/10">
        <table className="w-full text-sm">
          <thead className="bg-white/10 text-gray-300">
            <tr>
              <th className="p-3 text-left">Nombre</th>
              <th className="p-3 text-left">Correo</th>
              <th className="p-3 text-left">Rol</th>
              <th className="p-3 text-left">Estado</th>
              {esAdmin && <th className="p-3 text-center">Acciones</th>}
            </tr>
          </thead>
          <tbody>
            {usuarios.length > 0 ? (
              usuarios.map((u, i) => (
                <motion.tr
                  key={u.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-t border-white/10 hover:bg-white/10 transition"
                >
                  <td className="p-3">{u.nombre}</td>
                  <td className="p-3">{u.email}</td>
                  <td className="p-3">{u.rol?.nombre || "—"}</td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${
                        u.activo ? "bg-green-600/60" : "bg-red-600/60"
                      }`}
                    >
                      {u.activo ? "Activo" : "Inactivo"}
                    </span>
                  </td>

                  {esAdmin && (
                    <td className="p-3 flex justify-center gap-3">
                      <button
                        onClick={() => cambiarEstado(u.id, u.activo)}
                        className="hover:text-blue-400 transition"
                      >
                        <ShieldCheck size={18} />
                      </button>
                      <button
                        onClick={() => eliminarUsuario(u.id)}
                        className="hover:text-red-500 transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  )}
                </motion.tr>
              ))
            ) : (
              <tr>
                <td colSpan={esAdmin ? 5 : 4} className="text-center py-6 text-white/60">
                  No hay usuarios registrados
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL DE CREACIÓN (solo admin) */}
      <AnimatePresence>
        {esAdmin && modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="bg-[#1e1b4b] p-8 rounded-2xl w-[400px] shadow-2xl border border-white/20"
            >
              <h2 className="text-xl font-bold mb-4">👤 Registrar Usuario</h2>
              <form onSubmit={crearUsuario} className="flex flex-col gap-3">
                <input
                  type="text"
                  placeholder="Nombre"
                  required
                  value={nuevoUsuario.nombre}
                  onChange={(e) =>
                    setNuevoUsuario({ ...nuevoUsuario, nombre: e.target.value })
                  }
                  className="p-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:ring-2 focus:ring-indigo-400"
                />
                <input
                  type="email"
                  placeholder="Correo"
                  required
                  value={nuevoUsuario.email}
                  onChange={(e) =>
                    setNuevoUsuario({ ...nuevoUsuario, email: e.target.value })
                  }
                  className="p-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:ring-2 focus:ring-indigo-400"
                />
                <input
                  type="password"
                  placeholder="Contraseña"
                  required
                  value={nuevoUsuario.password}
                  onChange={(e) =>
                    setNuevoUsuario({ ...nuevoUsuario, password: e.target.value })
                  }
                  className="p-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:ring-2 focus:ring-indigo-400"
                />
                <select
                  required
                  value={nuevoUsuario.rolId}
                  onChange={(e) =>
                    setNuevoUsuario({ ...nuevoUsuario, rolId: e.target.value })
                  }
                  className="p-2 bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-indigo-400"
                >
                  <option value="">Seleccionar rol</option>
                  {roles.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.nombre}
                    </option>
                  ))}
                </select>

                <div className="flex justify-between mt-4">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold"
                  >
                    Guardar
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MainLayout>
  );
}
