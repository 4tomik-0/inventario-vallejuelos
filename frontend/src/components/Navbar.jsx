import { motion } from "framer-motion";
import { Bell, User } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem("usuario");
    if (data) setUsuario(JSON.parse(data));
  }, []);

  const irAlPerfil = () => {
    window.location.href = "/perfil";
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full sticky top-0 z-40 flex justify-between items-center bg-white/10 backdrop-blur-md border-b border-white/10 shadow-lg px-6 py-3"
    >
      <h2 className="text-lg font-semibold tracking-wide text-white">
        Bienvenido,{" "}
        <span className="text-indigo-400">
          {usuario ? usuario.nombre.split(" ")[0] : "Invitado"}
        </span>
      </h2>

      <div className="flex items-center gap-4">
        {/* Notificaciones */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          className="p-2 bg-indigo-500/10 hover:bg-indigo-500/20 rounded-full transition-all duration-400"
        >
          <Bell size={18} className="text-indigo-400" />
        </motion.button>

        {/* Perfil */}
        <motion.div
          onClick={irAlPerfil}
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 bg-indigo-500/10 rounded-full px-3 py-1 border border-indigo-400/20 cursor-pointer hover:bg-indigo-500/20 transition-all"
        >
          <User size={18} className="text-indigo-400" />
          <span className="text-sm text-gray-300">
            {usuario ? usuario.rol?.nombre || "Usuario" : "Perfil"}
          </span>
        </motion.div>
      </div>
    </motion.header>
  );
}
