import { motion } from "framer-motion";
import { ArrowDownCircle, ArrowUpCircle, Package } from "lucide-react";

const movimientos = [
  {
    id: 1,
    tipo: "entrada",
    producto: "Cuadernos Norma",
    cantidad: 30,
    fecha: "2025-10-21 10:24",
  },
  {
    id: 2,
    tipo: "salida",
    producto: "Lapiceros azules",
    cantidad: 10,
    fecha: "2025-10-21 09:55",
  },
  {
    id: 3,
    tipo: "entrada",
    producto: "Resmas Carta",
    cantidad: 5,
    fecha: "2025-10-21 08:12",
  },
];

const RecentActivity = () => {
  return (
    <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-xl mt-6">
      <h2 className="text-xl font-semibold mb-4">🕓 Actividad Reciente</h2>
      <div className="space-y-4">
        {movimientos.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center justify-between bg-white/5 px-4 py-3 rounded-lg border border-white/10"
          >
            <div className="flex items-center gap-3">
              {m.tipo === "entrada" ? (
                <ArrowDownCircle className="text-green-400" />
              ) : (
                <ArrowUpCircle className="text-red-400" />
              )}
              <div>
                <p className="text-sm font-medium">
                  {m.tipo === "entrada" ? "Entrada de" : "Salida de"}{" "}
                  <span className="text-indigo-300">{m.producto}</span>
                </p>
                <p className="text-xs text-white/50">{m.fecha}</p>
              </div>
            </div>
            <span
              className={`text-sm font-semibold ${
                m.tipo === "entrada" ? "text-green-400" : "text-red-400"
              }`}
            >
              {m.cantidad} und
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;
