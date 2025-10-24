import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import jsPDF from "jspdf";
import "jspdf-autotable";
import MainLayout from "../components/layout/MainLayout";
import { Download } from "lucide-react";
import toast from "react-hot-toast";

export default function Reportes() {
  const [stats, setStats] = useState({ entradas: 0, salidas: 0, productos: 0, usuarios: 0 });
  const [grafica, setGrafica] = useState([]);

  const cargarDatos = async () => {
    try {
      const token = localStorage.getItem("token");
      const [prod, ent, sal, usu] = await Promise.all([
        axios.get("http://localhost:4000/api/productos", { headers: { Authorization: `Bearer ${token}` } }),
        axios.get("http://localhost:4000/api/entradas", { headers: { Authorization: `Bearer ${token}` } }),
        axios.get("http://localhost:4000/api/salidas", { headers: { Authorization: `Bearer ${token}` } }),
        axios.get("http://localhost:4000/api/usuarios", { headers: { Authorization: `Bearer ${token}` } }),
      ]);

      setStats({
        productos: prod.data.length,
        entradas: ent.data.length,
        salidas: sal.data.length,
        usuarios: usu.data.length,
      });

      const data = [
        { name: "Entradas", value: ent.data.length },
        { name: "Salidas", value: sal.data.length },
        { name: "Productos", value: prod.data.length },
        { name: "Usuarios", value: usu.data.length },
      ];
      setGrafica(data);
    } catch (err) {
      console.error(err);
      toast.error("Error al generar reportes");
    }
  };

  useEffect(() => { cargarDatos(); }, []);

  const COLORS = ["#22c55e", "#ef4444", "#3b82f6", "#8b5cf6"];

  const generarPDF = () => {
    const doc = new jsPDF();
    doc.text("Reporte Mensual - Sistema de Inventario Vallejuelos", 14, 15);
    doc.autoTable({
      head: [["Métrica", "Total"]],
      body: [
        ["Entradas", stats.entradas],
        ["Salidas", stats.salidas],
        ["Productos", stats.productos],
        ["Usuarios", stats.usuarios],
      ],
    });
    doc.save("reporte_mensual_vallejuelos.pdf");
  };

  return (
    <MainLayout title="📑 Reportes Mensuales" subtitle="Análisis del inventario y movimientos">
      <div className="flex justify-end mb-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={generarPDF}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg text-white shadow-md"
        >
          <Download size={18} /> Descargar PDF
        </motion.button>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-white">
        <div className="bg-white/10 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
          <h2 className="text-lg mb-4 text-cyan-400 font-semibold">📊 Totales del mes</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={grafica}>
              <XAxis dataKey="name" stroke="#aaa" />
              <YAxis stroke="#aaa" />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white/10 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
          <h2 className="text-lg mb-4 text-indigo-400 font-semibold">📈 Distribución general</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={grafica} cx="50%" cy="50%" label outerRadius={110} fill="#8884d8" dataKey="value">
                {grafica.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </section>
    </MainLayout>
  );
}
