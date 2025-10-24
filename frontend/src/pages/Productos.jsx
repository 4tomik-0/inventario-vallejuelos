import { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Edit, Search } from "lucide-react";
import toast from "react-hot-toast";
import MainLayout from "../components/layout/MainLayout";

const Productos = () => {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editando, setEditando] = useState(false);
  const [productoActual, setProductoActual] = useState(null);
  const [nuevoProducto, setNuevoProducto] = useState({
    nombre: "",
    categoriaId: "",
    precio: "",
    cantidad: "",
    stock_minimo: "",
    proveedor: "",
  });

  const usuario = JSON.parse(localStorage.getItem("usuario"));
  const esAdmin = usuario?.rol?.nombre === "admin";

  // 🔄 Cargar productos y categorías
  const cargarDatos = async () => {
    try {
      const [resProductos, resCategorias] = await Promise.all([
        axios.get("http://localhost:4000/api/productos"),
        axios.get("http://localhost:4000/api/categorias"),
      ]);
      setProductos(resProductos.data);
      setCategorias(resCategorias.data);
    } catch (err) {
      toast.error("❌ Error al cargar datos");
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  // 💾 Guardar producto (solo admin)
  const guardarProducto = async (e) => {
    e.preventDefault();
    if (!esAdmin) return toast.error("No tienes permiso para modificar productos");

    const data = {
      ...nuevoProducto,
      categoriaId: Number(nuevoProducto.categoriaId),
      precio: Number(nuevoProducto.precio),
      cantidad: Number(nuevoProducto.cantidad),
      stock_minimo: Number(nuevoProducto.stock_minimo),
    };

    try {
      if (editando) {
        await axios.put(`http://localhost:4000/api/productos/${productoActual.id}`, data);
        toast.success("✏️ Producto actualizado");
      } else {
        await axios.post("http://localhost:4000/api/productos", data);
        toast.success("✅ Producto agregado");
      }
      setModalOpen(false);
      setEditando(false);
      setProductoActual(null);
      setNuevoProducto({
        nombre: "",
        categoriaId: "",
        precio: "",
        cantidad: "",
        stock_minimo: "",
        proveedor: "",
      });
      cargarDatos();
    } catch (err) {
      toast.error("❌ Error al guardar producto");
    }
  };

  // 🗑️ Eliminar producto (solo admin)
  const eliminarProducto = async (id) => {
    if (!esAdmin) return toast.error("No tienes permisos para eliminar");
    if (!confirm("¿Eliminar este producto?")) return;
    try {
      await axios.delete(`http://localhost:4000/api/productos/${id}`);
      toast.success("🗑️ Producto eliminado");
      cargarDatos();
    } catch {
      toast.error("Error al eliminar producto");
    }
  };

  // ✏️ Editar
  const editarProducto = (producto) => {
    if (!esAdmin) return toast.error("No tienes permisos para editar");
    setEditando(true);
    setProductoActual(producto);
    setNuevoProducto({
      nombre: producto.nombre,
      categoriaId: producto.categoriaId || "",
      precio: producto.precio,
      cantidad: producto.cantidad,
      stock_minimo: producto.stock_minimo,
      proveedor: producto.proveedor,
    });
    setModalOpen(true);
  };

  const productosFiltrados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <MainLayout title="📦 Productos" subtitle="Inventario general del sistema">
      <div className="p-6 text-white">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold tracking-wide">Inventario General</h1>
          {esAdmin && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => {
                setModalOpen(true);
                setEditando(false);
              }}
              className="bg-gradient-to-r from-indigo-600 to-fuchsia-600 px-4 py-2 rounded-lg font-semibold shadow-lg hover:shadow-xl transition"
            >
              <Plus className="inline mr-2" /> Nuevo Producto
            </motion.button>
          )}
        </div>

        {/* Barra búsqueda */}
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

        {/* Tabla */}
        <div className="overflow-x-auto bg-gray-800/40 backdrop-blur-lg rounded-2xl shadow-xl border border-gray-700">
          <table className="w-full text-sm">
            <thead className="bg-gray-800/60 border-b border-gray-700">
              <tr className="text-left text-gray-300 uppercase text-xs">
                <th className="p-3">Nombre</th>
                <th className="p-3">Categoría</th>
                <th className="p-3">Precio</th>
                <th className="p-3">Cantidad</th>
                <th className="p-3">Stock Mínimo</th>
                <th className="p-3">Proveedor</th>
                {esAdmin && <th className="p-3 text-center">Acciones</th>}
              </tr>
            </thead>
            <tbody>
              {productosFiltrados.length > 0 ? (
                productosFiltrados.map((p, i) => (
                  <motion.tr
                    key={p.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-t border-gray-700 hover:bg-gray-800/60 transition"
                  >
                    <td className="p-3 font-medium">{p.nombre}</td>
                    <td className="p-3 text-gray-300">{p.categoria?.nombre || "—"}</td>
                    <td className="p-3 text-green-400 font-semibold">
                      ${Number(p.precio).toLocaleString()}
                    </td>
                    <td className="p-3">{p.cantidad}</td>
                    <td
                      className={`p-3 ${
                        p.cantidad <= p.stock_minimo
                          ? "text-red-400 font-bold"
                          : "text-yellow-300"
                      }`}
                    >
                      {p.stock_minimo}
                    </td>
                    <td className="p-3 text-gray-300">{p.proveedor}</td>
                    {esAdmin && (
                      <td className="p-3 flex justify-center gap-3">
                        <button
                          onClick={() => editarProducto(p)}
                          className="hover:text-yellow-400 transition"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => eliminarProducto(p.id)}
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
                  <td colSpan={esAdmin ? 7 : 6} className="text-center py-6 text-gray-500">
                    No hay productos registrados
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Modal (solo admin) */}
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
                <h2 className="text-xl font-bold mb-4 text-white">
                  {editando ? "✏️ Editar Producto" : "🧾 Nuevo Producto"}
                </h2>
                <form onSubmit={guardarProducto} className="flex flex-col gap-3">
                  <input
                    type="text"
                    placeholder="Nombre"
                    required
                    value={nuevoProducto.nombre}
                    onChange={(e) =>
                      setNuevoProducto({ ...nuevoProducto, nombre: e.target.value })
                    }
                    className="p-2 bg-gray-800 border border-gray-700 rounded-lg text-white"
                  />
                  <select
                    value={nuevoProducto.categoriaId}
                    onChange={(e) =>
                      setNuevoProducto({
                        ...nuevoProducto,
                        categoriaId: e.target.value,
                      })
                    }
                    className="p-2 bg-gray-800 border border-gray-700 rounded-lg text-white"
                  >
                    <option value="">Seleccionar categoría</option>
                    {categorias.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.nombre}
                      </option>
                    ))}
                  </select>

                  {[
                    { name: "precio", label: "Precio" },
                    { name: "cantidad", label: "Cantidad" },
                    { name: "stock_minimo", label: "Stock Mínimo" },
                    { name: "proveedor", label: "Proveedor" },
                  ].map((field) => (
                    <input
                      key={field.name}
                      type="text"
                      placeholder={field.label}
                      required
                      value={nuevoProducto[field.name]}
                      onChange={(e) =>
                        setNuevoProducto({
                          ...nuevoProducto,
                          [field.name]: e.target.value,
                        })
                      }
                      className="p-2 bg-gray-800 border border-gray-700 rounded-lg text-white"
                    />
                  ))}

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
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg"
                    >
                      {editando ? "Actualizar" : "Guardar"}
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

export default Productos;
