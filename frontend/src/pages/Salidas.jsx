import { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Package, Search } from "lucide-react";
import toast from "react-hot-toast";
import MainLayout from "../components/layout/MainLayout";

const Salidas = () => {
  const [salidas, setSalidas] = useState([]);
  const [productos, setProductos] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [filtro, setFiltro] = useState("");
  const [nuevaSalida, setNuevaSalida] = useState({
    productoId: "",
    cantidad: "",
    descripcion: "",
  });

  const usuario = JSON.parse(localStorage.getItem("usuario"));
  const esAdmin = usuario?.rol?.nombre === "admin";

  const cargarDatos = async () => {
    try {
      const token = localStorage.getItem("token");
      const [resSalidas, resProductos] = await Promise.all([
        axios.get("http://localhost:4000/api/salidas", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axios.get("http://localhost:4000/api/productos", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);
      setSalidas(resSalidas.data);
      setProductos(resProductos.data);
    } catch {
      toast.error("❌ Error al cargar datos");
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const guardarSalida = async (e) => {
    e.preventDefault();
    if (!esAdmin) return toast.error("No tienes permisos para registrar salidas");
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:4000/api/salidas",
        {
          productoId: nuevaSalida.productoId,
          cantidad: nuevaSalida.cantidad,
          descripcion: nuevaSalida.descripcion,
          usuarioId: usuario?.id,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("✅ Salida registrada");
      setModalOpen(false);
      setNuevaSalida({ productoId: "", cantidad: "", descripcion: "" });
      cargarDatos();
    } catch {
      toast.error("Error al registrar salida");
    }
  };

  const eliminarSalida = async (id) => {
    if (!esAdmin) return toast.error("No tienes permisos para eliminar");
    if (!confirm("¿Eliminar esta salida?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:4000/api/salidas/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("🗑️ Salida eliminada");
      cargarDatos();
    } catch {
      toast.error("Error al eliminar salida");
    }
  };

  const salidasFiltradas = salidas.filter((s) =>
    s.producto?.nombre?.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <MainLayout title="📤 Salidas" subtitle="Control y registro de egresos del inventario">
      <div className="p-6 text-white">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <div className="relative w-full md:w-1/3">
            <Search className="absolute left-3 top-3 text-rose-400" size={18} />
            <input
              type="text"
              placeholder="Buscar producto..."
              value={filtro}
              onChange={(e) => setFiltro(e.target.value)}
              className="w-full pl-10 pr-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:ring-2 focus:ring-rose-400 outline-none transition"
            />
          </div>

          {esAdmin && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => setModalOpen(true)}
              className="bg-gradient-to-r from-rose-600 to-red-500 px-5 py-2 rounded-lg font-semibold shadow-md hover:shadow-lg transition text-white flex items-center gap-2"
            >
              <Plus size={18} /> Nueva Salida
            </motion.button>
          )}
        </div>

        {/* Tabla */}
        <div className="overflow-x-auto bg-gray-800/40 backdrop-blur-xl rounded-2xl shadow-xl border border-gray-700">
          <table className="w-full text-sm">
            <thead className="bg-gray-800/60 text-gray-300 uppercase text-xs border-b border-gray-700">
              <tr>
                <th className="p-3 text-left">Producto</th>
                <th className="p-3 text-left">Cantidad</th>
                <th className="p-3 text-left">Descripción</th>
                <th className="p-3 text-left">Fecha</th>
                {esAdmin && <th className="p-3 text-center">Acciones</th>}
              </tr>
            </thead>
            <tbody>
              {salidasFiltradas.length > 0 ? (
                salidasFiltradas.map((s, i) => (
                  <motion.tr
                    key={s.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-t border-gray-700 hover:bg-gray-800/70 transition"
                  >
                    <td className="p-3 flex items-center gap-2">
                      <Package size={18} /> {s.producto?.nombre || "—"}
                    </td>
                    <td className="p-3 text-rose-400 font-semibold">-{s.cantidad}</td>
                    <td className="p-3">{s.descripcion}</td>
                    <td className="p-3 text-gray-400">
                      {new Date(s.fecha || s.createdAt).toLocaleString()}
                    </td>
                    {esAdmin && (
                      <td className="p-3 text-center">
                        <button
                          onClick={() => eliminarSalida(s.id)}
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
                  <td
                    colSpan={esAdmin ? 5 : 4}
                    className="text-center py-6 text-gray-500"
                  >
                    No hay salidas registradas
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Modal solo admin */}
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
                className="bg-gray-900 p-8 rounded-2xl w-[400px] shadow-2xl border border-gray-700"
              >
                <h2 className="text-xl font-bold mb-4">➖ Registrar Salida</h2>
                <form onSubmit={guardarSalida} className="flex flex-col gap-4">
                  <select
                    required
                    value={nuevaSalida.productoId}
                    onChange={(e) =>
                      setNuevaSalida({ ...nuevaSalida, productoId: e.target.value })
                    }
                    className="p-2 bg-gray-800 border border-gray-700 rounded-lg text-white"
                  >
                    <option value="">Seleccione un producto</option>
                    {productos.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.nombre}
                      </option>
                    ))}
                  </select>

                  <input
                    type="number"
                    placeholder="Cantidad"
                    required
                    value={nuevaSalida.cantidad}
                    onChange={(e) =>
                      setNuevaSalida({ ...nuevaSalida, cantidad: e.target.value })
                    }
                    className="p-2 bg-gray-800 border border-gray-700 rounded-lg text-white"
                  />

                  <input
                    type="text"
                    placeholder="Descripción"
                    required
                    value={nuevaSalida.descripcion}
                    onChange={(e) =>
                      setNuevaSalida({ ...nuevaSalida, descripcion: e.target.value })
                    }
                    className="p-2 bg-gray-800 border border-gray-700 rounded-lg text-white"
                  />

                  <div className="flex justify-between mt-4">
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="px-4 py-2 bg-red-500/20 hover:bg-red-500/40 rounded-lg"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-rose-600 hover:bg-rose-700 rounded-lg font-semibold"
                    >
                      Guardar
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MainLayout>
  );
};

export default Salidas;
