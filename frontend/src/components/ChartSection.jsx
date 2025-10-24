import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const COLORS = ["#00FFFF", "#9C27B0", "#FFB800", "#FF5E5E"];

export default function ChartSection() {
  const dataBarras = [
    { name: "Pastel Italiano", cantidad: 130 },
    { name: "Azúcar Granulada", cantidad: 40 },
    { name: "Capturadora 1080p", cantidad: 119 },
  ];

  const dataEntradas = [
    { name: "Capturadora 1080p", value: 128 },
    { name: "Azúcar Granulada", value: 59 },
  ];

  const dataSalidas = [
    { name: "Pastel Italiano", value: 50 },
    { name: "Mi Portillo", value: 13 },
    { name: "Otros", value: 4 },
  ];

  return (
    <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
      {/* Gráfico de barras */}
      <div className="bg-glass backdrop-blur-md border border-white/10 rounded-2xl shadow-soft p-5">
        <h4 className="font-semibold mb-3 text-cyan-400">Top Productos</h4>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={dataBarras}>
            <XAxis dataKey="name" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip />
            <Bar dataKey="cantidad" fill="#00FFFF" radius={[6,6,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Entradas */}
      <div className="bg-glass backdrop-blur-md border border-white/10 rounded-2xl shadow-soft p-5">
        <h4 className="font-semibold mb-3 text-cyan-400">Top Entradas</h4>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie data={dataEntradas} dataKey="value" nameKey="name" outerRadius={80} label>
              {dataEntradas.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Pie>
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Salidas */}
      <div className="bg-glass backdrop-blur-md border border-white/10 rounded-2xl shadow-soft p-5">
        <h4 className="font-semibold mb-3 text-cyan-400">Top Salidas</h4>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie data={dataSalidas} dataKey="value" nameKey="name" outerRadius={80} label>
              {dataSalidas.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Pie>
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
