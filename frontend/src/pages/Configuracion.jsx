import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/layout/Sidebar";
import { motion } from "framer-motion";
import Swal from "sweetalert2";

export default function Configuracion() {
  const [config, setConfig] = useState({
    nombre_sistema: "",
    moneda: "",
    correo_contacto: "",
    color_primario: "",
  });

  const cargarConfig = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:4000/api/configuracion", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setConfig(res.data);
    } catch (error) {
      console.error("Error al cargar configuración:", error);
    }
  };

  const guardarConfig = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.put("http://localhost:4000/api/configuracion", config, {
        headers: { Authorization: `Bearer ${token}` },
      });
      Swal.fire("✅ Guardado", "Configuración actualizada correctamente", "success");
    } catch (error) {
      Swal.fire("❌ Error", "No se pudo actualizar la configuración", "error");
    }
  };

  useEffect(() => {
    cargarConfig();
  }, []);

  return (
    <div className="flex h-screen bg-gray-950 text-white">
      <Sidebar />
      <div className="flex-1 p-8 overflow-y-auto">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold mb-8"
        >
          ⚙️ Configuración del Sistema
        </motion.h1>

        <form
          onSubmit={guardarConfig}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-800/50 p-8 rounded-xl border border-gray-700 shadow-lg"
        >
          <div>
            <label className="block text-sm mb-2">Nombre del Sistema</label>
            <input
              type="text"
              className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2 focus:border-blue-500"
              value={config.nombre_sistema}
              onChange={(e) => setConfig({ ...config, nombre_sistema: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Moneda</label>
            <input
              type="text"
              className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2 focus:border-blue-500"
              value={config.moneda}
              onChange={(e) => setConfig({ ...config, moneda: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Correo de Contacto</label>
            <input
              type="email"
              className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2 focus:border-blue-500"
              value={config.correo_contacto}
              onChange={(e) => setConfig({ ...config, correo_contacto: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Color Primario</label>
            <input
              type="color"
              className="w-20 h-10 bg-gray-900 border border-gray-700 rounded-lg cursor-pointer"
              value={config.color_primario}
              onChange={(e) => setConfig({ ...config, color_primario: e.target.value })}
            />
          </div>

          <button
            type="submit"
            className="md:col-span-2 mt-4 bg-blue-600 hover:bg-blue-500 p-3 rounded-lg font-semibold"
          >
            Guardar Cambios
          </button>
        </form>
      </div>
    </div>
  );
}

