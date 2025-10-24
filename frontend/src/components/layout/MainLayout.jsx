import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "../Navbar";
import { motion } from "framer-motion";

export default function MainLayout({ title, subtitle, children }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex min-h-screen bg-[#0a0a1a] text-white overflow-hidden">
      {/* SIDEBAR */}
      <Sidebar open={open} setOpen={setOpen} />

      {/* CONTENIDO */}
      <motion.main
        animate={{ marginLeft: open ? 240 : 70 }}
        transition={{ type: "spring", damping: 25 }}
        className="flex-1 p-6 transition-all duration-500"
      >
        <Navbar />
        <div className="max-w-7xl mx-auto">
          {title && (
            <h1 className="text-2xl font-bold mb-1 text-white/90">{title}</h1>
          )}
          {subtitle && (
            <p className="text-sm text-gray-400 mb-6">{subtitle}</p>
          )}
          {children}
        </div>
      </motion.main>
    </div>
  );
}
