import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import MainLayout from "../components/layout/MainLayout";
import { Package, ArrowDown, ArrowUp, Users, AlertTriangle } from "lucide-react";
import toast from "react-hot-toast";

// 🎆 Fondo animado tipo galaxia
const BackgroundParticles = () => {
  const canvasRef = useRef();
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);
    resize();

    const stars = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.7 + 0.5,
      dx: (Math.random() - 0.5) * 0.2,
      dy: (Math.random() - 0.5) * 0.2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(255,255,255,0.7)";
      for (const s of stars) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        s.x += s.dx;
        s.y += s.dy;
        if (s.x < 0 || s.x > canvas.width) s.dx *= -1;
        if (s.y < 0 || s.y > canvas.height) s.dy *= -1;
      }
      requestAnimationFrame(draw);
    };
    draw();
    return () => window.removeEventListener("resize", resize);
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 -z-10" />;
};

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [metrics, setMetrics] = useState({
    productos: 0, entradas: 0, salidas: 0, usuarios: 0,
  });
  const [stockBajo, setStockBajo] = useState([]);
  const [usuario, setUsuario] = useState(null);

  // Cargar datos reales
  useEffect(() => {
    const t = localStorage.getItem("token");
    const u = localStorage.getItem("usuario");
    if (u) setUsuario(JSON.parse(u));

    const cargar = async () => {
      try {
        const [p, e, s, u] = await Promise.all([
          axios.get("http://localhost:4000/api/productos", { headers: { Authorization: `Bearer ${t}` } }),
          axios.get("http://localhost:4000/api/entradas", { headers: { Authorization: `Bearer ${t}` } }),
          axios.get("http://localhost:4000/api/salidas", { headers: { Authorization: `Bearer ${t}` } }),
          axios.get("http://localhost:4000/api/usuarios", { headers: { Authorization: `Bearer ${t}` } }),
        ]);

        setMetrics({
          productos: p.data.length,
          entradas: e.data.length,
          salidas: s.data.length,
          usuarios: u.data.length,
        });

        setStockBajo(p.data.filter(prod => prod.cantidad <= prod.stock_minimo));

        const meses = ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];
        const entradasPorMes = agruparPorMes(e.data, meses);
        const salidasPorMes = agruparPorMes(s.data, meses);

        const mesesUnicos = [...new Set([...entradasPorMes.map(e=>e.name), ...salidasPorMes.map(s=>s.name)])];
        const combinado = mesesUnicos.map(m => ({
          name: m,
          entradas: entradasPorMes.find(e => e.name === m)?.cantidad || 0,
          salidas: salidasPorMes.find(s => s.name === m)?.cantidad || 0,
        }));
        setData(combinado);
      } catch (err) {
        console.error(err);
        toast.error("Error al cargar el panel");
      }
    };
    cargar();
  }, []);

  const agruparPorMes = (arr, meses) => {
    const conteo = {};
    arr.forEach(x => {
      const mes = new Date(x.createdAt || x.fecha).getMonth();
      conteo[meses[mes]] = (conteo[meses[mes]] || 0) + (x.cantidad || 1);
    });
    return Object.entries(conteo).map(([name, cantidad]) => ({ name, cantidad }));
  };

  const cards = [
    { title: "Productos", value: metrics.productos, icon: <Package />, color: "from-cyan-500/40 to-blue-600/30" },
    { title: "Entradas", value: metrics.entradas, icon: <ArrowDown />, color: "from-emerald-500/40 to-green-700/30" },
    { title: "Salidas", value: metrics.salidas, icon: <ArrowUp />, color: "from-rose-500/40 to-red-600/30" },
    { title: "Usuarios", value: metrics.usuarios, icon: <Users />, color: "from-indigo-500/40 to-purple-600/30" },
  ];

  return (
    <MainLayout title="🏠 Inicio" subtitle="Bienvenido al sistema de inventario Vallejuelos">
      <BackgroundParticles />

      {/* Bienvenida */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl p-8 mb-8 shadow-lg text-center text-white"
      >
        <h1 className="text-3xl font-bold mb-2">¡Hola, {usuario?.nombre || "Usuario"}!</h1>
        <p className="text-white/70">Aquí tienes un resumen de tu inventario y actividad reciente.</p>
      </motion.div>

      {/* Métricas */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {cards.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`bg-gradient-to-br ${m.color} p-6 rounded-2xl text-white border border-white/10 backdrop-blur-md shadow-xl`}
          >
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-base font-semibold">{m.title}</h2>
              <span className="text-2xl">{m.icon}</span>
            </div>
            <p className="text-4xl font-bold mt-2">{m.value}</p>
          </motion.div>
        ))}
      </section>

      {/* Gráfica */}
      <motion.section
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white/10 border border-white/10 rounded-2xl p-8 backdrop-blur-md mb-10"
      >
        <h2 className="text-xl font-semibold mb-4 text-cyan-400">📈 Movimientos mensuales</h2>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={data}>
            <XAxis dataKey="name" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip contentStyle={{ background: "#111", border: "none", color: "#fff" }} />
            <Legend />
            <Bar dataKey="entradas" fill="#22c55e" radius={[6,6,0,0]} />
            <Bar dataKey="salidas" fill="#ef4444" radius={[6,6,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.section>

      {/* Alertas */}
      {stockBajo.length > 0 && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-red-900/30 border border-red-500/30 p-6 rounded-2xl text-white backdrop-blur-md"
        >
          <h2 className="text-lg font-semibold flex items-center gap-2 text-red-400">
            <AlertTriangle size={20} /> Productos con stock bajo
          </h2>
          <ul className="mt-3 text-sm text-red-200 space-y-1">
            {stockBajo.map(p => (
              <li key={p.id}>🔸 {p.nombre} — {p.cantidad} unidades (mínimo {p.stock_minimo})</li>
            ))}
          </ul>
        </motion.section>
      )}
    </MainLayout>
  );
}
