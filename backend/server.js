import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/db.js";

// 🧩 Importar modelos (asegúrate de que todos los modelos estén definidos antes de sync)
import "./models/Rol.js";
import "./models/Usuario.js";
import "./models/Categoria.js";
import "./models/Producto.js";
import "./models/Entrada.js";
import "./models/Salida.js";
import "./models/Factura.js";
import "./models/Cotizacion.js";
import "./models/Auditoria.js";

// 🛣️ Importar rutas
import authRoutes from "./routes/authRoutes.js";
import categoriaRoutes from "./routes/categoriaRoutes.js";
import productoRoutes from "./routes/productoRoutes.js";
import entradaRoutes from "./routes/entradaRoutes.js";
import salidaRoutes from "./routes/salidaRoutes.js";
import facturaRoutes from "./routes/facturaRoutes.js";
import cotizacionRoutes from "./routes/cotizacionRoutes.js";
import auditoriaRoutes from "./routes/auditoriaRoutes.js";
import usuarioRoutes from "./routes/usuarioRoutes.js";
import rolRoutes from "./routes/rolRoutes.js";
import configRoutes from "./routes/configRoutes.js";
import testEmailRoutes from "./routes/testEmail.js";

dotenv.config();
const app = express();

// 🌐 Middlewares
app.use(cors());
app.use(express.json());

// 🧭 Rutas base
app.use("/api/auth", authRoutes);
app.use("/api/categorias", categoriaRoutes);
app.use("/api/productos", productoRoutes);
app.use("/api/entradas", entradaRoutes);
app.use("/api/salidas", salidaRoutes);
app.use("/api/facturas", facturaRoutes);
app.use("/api/cotizaciones", cotizacionRoutes);
app.use("/api/auditoria", auditoriaRoutes);
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/roles", rolRoutes);
app.use("/api/configuracion", configRoutes);
app.use("/api/test-email", testEmailRoutes);

// 🧪 Ruta de prueba
app.get("/", (req, res) => {
  res.send("Servidor del Inventario Vallejuelos activo 🚀");
});

// 🚀 Inicializar servidor y base de datos
const PORT = process.env.PORT || 4000;

const iniciarServidor = async () => {
  try {
    console.log("⏳ Conectando con la base de datos...");

    await db.authenticate();
    console.log("✅ Conexión a la base de datos exitosa");

    // ⚙️ Sincronización de modelos (modo seguro)
    // En desarrollo: { alter: true } si estás modificando modelos
    // En producción: sin alter ni force
    await db.sync();
    console.log("📦 Modelos sincronizados correctamente");

    // 🖥️ Iniciar servidor
    app.listen(PORT, () => {
      console.log(`🌍 Servidor escuchando en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Error al iniciar el servidor o conectar con la base de datos:");
    console.error(error);
  }
};

iniciarServidor();
