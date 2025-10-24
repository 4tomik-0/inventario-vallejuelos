import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Package, ArrowDownCircle, ArrowUpCircle,
  Users, LogOut, BarChart3, ChevronLeft, UserCheck, User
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

  const baseLinks = [
    { to: "/dashboard", label: "Inicio", icon: <LayoutDashboard size={18} /> },
    { to: "/productos", label: "Productos", icon: <Package size={18} /> },
    { to: "/entradas", label: "Entradas", icon: <ArrowDownCircle size={18} /> },
    { to: "/salidas", label: "Salidas", icon: <ArrowUpCircle size={18} /> },
    { to: "/perfil", label: "Perfil", icon: <User size={18} /> },
  ];

  let links = baseLinks;

  if (usuario?.rol?.nombre === "admin") {
    links = [
      ...baseLinks,
      { to: "/usuarios", label: "Usuarios", icon: <Users size={18} /> },
      { to: "/admin/solicitudes", label: "Solicitudes", icon: <UserCheck size={18} /> },
      { to: "/reportes", label: "Reportes", icon: <BarChart3 size={18} /> },
    ];
  } else if (usuario?.rol?.nombre === "supervisor") {
    links = [...baseLinks, { to: "/reportes", label: "Reportes", icon: <BarChart3 size={18} /> }];
  }

  return (
    <motion.aside
      animate={{ width: open ? 240 : 70 }}
      transition={{ type: "spring", stiffness: 250, damping: 25 }}
      className="h-screen fixed top-0 left-0 bg-gradient-to-b from-[#0f172a]/95 to-[#020617]/95 backdrop-blur-2xl shadow-inner border-r border-white/10 flex flex-col z-40"
    >
      <div className="flex justify-end items-center p-3">
        <motion.button
          animate={{ rotate: open ? 0 : 180 }}
          onClick={() => setOpen(!open)}
          className="bg-white/10 hover:bg-white/20 p-1 rounded-full transition"
        >
          <ChevronLeft size={20} />
        </motion.button>
      </div>

      <nav className="flex flex-col gap-1 mt-2 px-2">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              location.pathname === l.to
                ? "bg-white/10 text-cyan-400"
                : "text-gray-300 hover:bg-white/10"
            }`}
          >
            {l.icon}
            {open && <span>{l.label}</span>}
          </Link>
        ))}
      </nav>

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
