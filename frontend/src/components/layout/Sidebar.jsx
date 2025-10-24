import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  ArrowDownCircle,
  ArrowUpCircle,
  Users,
  Settings,
  LogOut,
  BarChart3,
  ChevronLeft,
  UserCheck,
  UserCircle,
  Info,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Sidebar({ open, setOpen }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem("usuario");
    if (data) setUsuario(JSON.parse(data));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    navigate("/");
  };

  // ✅ Enlaces dinámicos
  const links = [
    { to: "/dashboard", label: "Inicio", icon: <LayoutDashboard size={18} /> },
    { to: "/productos", label: "Productos", icon: <Package size={18} /> },
    { to: "/entradas", label: "Entradas", icon: <ArrowDownCircle size={18} /> },
    { to: "/salidas", label: "Salidas", icon: <ArrowUpCircle size={18} /> },
    { to: "/usuarios", label: "Usuarios", icon: <Users size={18} /> },
    {
      to: "/admin/solicitudes",
      label: "Solicitudes de ingreso",
      icon: <UserCheck size={18} />,
    },
    { to: "/reportes", label: "Reportes", icon: <BarChart3 size={18} /> },
    {
      to: "/sobre-nosotros",
      label: "Sobre Nosotros",
      icon: <Info size={18} />,
    },
    { to: "/configuracion", label: "Configuración", icon: <Settings size={18} /> },
  ];

  return (
    <motion.aside
      animate={{ width: open ? 240 : 70 }}
      transition={{ type: "spring", stiffness: 250, damping: 25 }}
      className="h-screen fixed top-0 left-0 bg-gradient-to-b from-[#0f172a]/95 to-[#020617]/95 backdrop-blur-2xl shadow-[inset_0_0_20px_rgba(255,255,255,0.05)] border-r border-white/10 flex flex-col z-40"
    >
      {/* CABECERA */}
      <div className="flex justify-between items-center px-3 py-2">
        <button
          onClick={() => navigate("/perfil")}
          className="flex items-center gap-2 text-gray-300 hover:text-indigo-400 transition"
        >
          <UserCircle size={24} />
          {open && (
            <span className="text-sm font-medium truncate max-w-[120px]">
              {usuario ? usuario.nombre : "Mi Perfil"}
            </span>
          )}
        </button>

        <motion.button
          animate={{ rotate: open ? 0 : 180 }}
          transition={{ duration: 0.3 }}
          onClick={() => setOpen(!open)}
          className="bg-white/10 hover:bg-white/20 p-1 rounded-full transition"
        >
          <ChevronLeft size={20} />
        </motion.button>
      </div>

      {/* MENÚ */}
      <nav className="flex flex-col gap-1 mt-2 px-2">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/10 ${
              location.pathname === link.to
                ? "bg-white/10 text-cyan-400"
                : "text-gray-300"
            }`}
          >
            {link.icon}
            {open && <span>{link.label}</span>}
          </Link>
        ))}
      </nav>

      {/* BOTÓN SALIR */}
      <div className="mt-auto mb-4 px-3">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-sm font-medium hover:bg-red-500/20 text-gray-300"
        >
          <LogOut size={18} />
          {open && <span>Salir</span>}
        </button>
      </div>
    </motion.aside>
  );
}
