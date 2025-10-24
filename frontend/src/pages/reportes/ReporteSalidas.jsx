import { useEffect, useState } from "react";
import axios from "axios";
import { FileDown, FileSpreadsheet } from "lucide-react";
import MainLayout from "../../components/layout/MainLayout";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";

export default function ReporteSalidas() {
  const [salidas, setSalidas] = useState([]);

  const cargarSalidas = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:4000/api/salidas", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSalidas(res.data);
    } catch (error) {
      console.error("❌ Error al cargar salidas:", error);
    }
  };

  useEffect(() => {
    cargarSalidas();
  }, []);

  const exportarPDF = () => {
    const doc = new jsPDF();
    doc.text("Reporte de Salidas", 14, 15);
    const tabla = salidas.map((s, i) => [
      i + 1,
      s.producto?.nombre || "—",
      s.cantidad,
      s.descripcion,
      new Date(s.fecha).toLocaleDateString(),
    ]);
    doc.autoTable({
      head: [["#", "Producto", "Cantidad", "Descripción", "Fecha"]],
      body: tabla,
      startY: 20,
    });
    doc.save("reporte_salidas.pdf");
  };

  const exportarExcel = () => {
    const hoja = XLSX.utils.json_to_sheet(
      salidas.map((s, i) => ({
        ID: i + 1,
        Producto: s.producto?.nombre || "—",
        Cantidad: s.cantidad,
        Descripción: s.descripcion,
        Fecha: new Date(s.fecha).toLocaleDateString(),
      }))
    );
    const libro = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(libro, hoja, "Salidas");
    XLSX.writeFile(libro, "reporte_salidas.xlsx");
  };

  return (
    <MainLayout
      title="📤 Reporte de Salidas"
      subtitle="Resumen detallado de las salidas registradas"
    >
      <div className="flex justify-end gap-4 mb-6">
        <button
          onClick={exportarPDF}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-white transition"
        >
          <FileDown size={18} /> PDF
        </button>
        <button
          onClick={exportarExcel}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/20 hover:bg-green-500/30 text-white transition"
        >
          <FileSpreadsheet size={18} /> Excel
        </button>
      </div>

      <div className="bg-glass backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-soft overflow-x-auto">
        <table className="w-full text-sm text-white/90">
          <thead className="text-rose-400 text-xs uppercase border-b border-white/10">
            <tr>
              <th className="p-3 text-left">Producto</th>
              <th className="p-3 text-left">Cantidad</th>
              <th className="p-3 text-left">Descripción</th>
              <th className="p-3 text-left">Fecha</th>
            </tr>
          </thead>
          <tbody>
            {salidas.length > 0 ? (
              salidas.map((s, i) => (
                <tr key={i} className="border-b border-white/10 hover:bg-white/5 transition">
                  <td className="p-3">{s.producto?.nombre || "—"}</td>
                  <td className="p-3 text-rose-400 font-semibold">
                    -{s.cantidad}
                  </td>
                  <td className="p-3">{s.descripcion}</td>
                  <td className="p-3 text-gray-400">
                    {new Date(s.fecha).toLocaleDateString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center py-6 text-white/60">
                  No hay salidas registradas
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </MainLayout>
  );
}

