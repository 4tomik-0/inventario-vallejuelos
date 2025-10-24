import { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Search } from "lucide-react";
import toast from "react-hot-toast";
import MainLayout from "../components/layout/MainLayout";

const Entradas = () => {
  const [entradas, setEntradas] = useState([]);
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [nuevaEntrada, setNuevaEntrada] = useState({
    productoId: "",
    cantidad: "",
    observacion: "",
  });

  const usuario = JSON.parse(localStorage.getItem("usuario"));
  const esAdmin = usuario?.rol?.nombre === "admin";

  const cargarDatos = async () => {
    try {
      const [resProd, resEnt] = await Promise.all([
        axios.get("http://localhost:4000/api/productos"),
        axios.get("http://localhost:4000/api/entradas"),
      ]);
      setProductos(resProd.data);
      setEntradas(resEnt.data);
    } catch {
      toast.error("❌ Error al cargar datos");
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const crearEntrada = async (e) => {
    e.preventDefault();
    if (!esAdmin) return toast.error("No tienes permisos para registrar entradas");
    try {
      await axios.post("http://localhost:4000/api/entradas", {
        productoId: Number(nuevaEntrada.productoId),
        cantidad: Number(nuevaEntrada.cantidad),
        observacion: nuevaEntrada.observacion,
      });
      toast.success("✅ Entrada registrada");
      setModalOpen(false);
      setNuevaEntrada({ productoId: "", cantidad: "", observacion: "" });
      cargarDatos();
    } catch {
      toast.error("Error al registrar entrada");
    }
  };

  const entradasFiltradas = entradas.filter((e) =>
    e.producto?.nombre?.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <MainLayout title="📥 Entradas" subtitle="Registro de ingresos al inventario">
      <div className="p-6 text-white">
        <div className="flex justify-between mb-6 items-center">
          <h1 className="text-2xl font-bold tracking-wide">Registro de Entradas</h1>
          {esAdmin && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => setModalOpen(true)}
              className="bg-gradient-to-r from-green-600 to-emerald-600 px-4 py-2 rounded-lg font-semibold shadow-lg hover:shadow-xl transition"
            >
              <Plus className="inline mr-2" /> Nueva Entrada
            </motion.button>
          )}
        </div>

        <div className="flex items-center bg-gray-800 px-3 py-2 rounded-lg mb-4 w-80 border border-gray-700">
          <Search size={18} className="text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="Buscar producto..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="bg-transparent outline-none text-sm text-gray-200 placeholder-gray-500 w-full"
          />
        </div>

        <div className="overflow-x-auto bg-gray-800/40 backdrop-blur-lg rounded-2xl border border-gray-700 shadow-xl">
          <table className="w-full text-sm text-center border-collapse">
            <thead className="bg-gray-800/60 border-b border-gray-700 text-gray-300 uppercase text-xs">
              <tr>
                <th className="p-3 text-center">Producto</th>
                <th className="p-3 text-center">Cantidad</th>
                <th className="p-3 text-center">Observación</th>
                <th className="p-3 text-center">Fecha</th>
              </tr>
            </thead>
            <tbody>
              {entradasFiltradas.length > 0 ? (
                entradasFiltradas.map((e, i) => (
                  <motion.tr
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-t border-gray-700 hover:bg-gray-800/70 transition duration-200 ease-in-out"
                  >
                    <td className="p-3">{e.producto?.nombre || "—"}</td>
                    <td className="p-3 text-green-400 font-semibold">{e.cantidad}</td>
                    <td className="p-3">{e.observacion || "—"}</td>
                    <td className="p-3 text-gray-400">
                      {new Date(e.createdAt).toLocaleString()}
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="py-6 text-gray-500 text-center">
                    No hay entradas registradas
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
                <h2 className="text-xl font-bold mb-4">🧾 Registrar Entrada</h2>
                <form onSubmit={crearEntrada} className="flex flex-col gap-3">
                  <select
                    value={nuevaEntrada.productoId}
                    onChange={(e) =>
                      setNuevaEntrada({
                        ...nuevaEntrada,
                        productoId: e.target.value,
                      })
                    }
                    required
                    className="p-2 bg-gray-800 border border-gray-700 rounded-lg text-white"
                  >
                    <option value="">Seleccionar producto</option>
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
                    value={nuevaEntrada.cantidad}
                    onChange={(e) =>
                      setNuevaEntrada({ ...nuevaEntrada, cantidad: e.target.value })
                    }
                    className="p-2 bg-gray-800 border border-gray-700 rounded-lg text-white"
                  />

                  <input
                    type="text"
                    placeholder="Observación (opcional)"
                    value={nuevaEntrada.observacion}
                    onChange={(e) =>
                      setNuevaEntrada({
                        ...nuevaEntrada,
                        observacion: e.target.value,
                      })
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
                      className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg"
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

export default Entradas;
