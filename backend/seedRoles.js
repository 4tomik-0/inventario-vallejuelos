import db from "./config/db.js";
import Rol from "./models/Rol.js";

const inicializarRoles = async () => {
  try {
    await db.authenticate();
    console.log("✅ Conectado a la base de datos.");

    // Sincronizar modelo (no borra tablas si ya existen)
    await db.sync({ alter: true });

    const rolesBase = ["Administrador", "Empleado", "Supervisor"];

    for (const nombre of rolesBase) {
      const existe = await Rol.findOne({ where: { nombre } });
      if (!existe) {
        await Rol.create({ nombre });
        console.log(`🟢 Rol creado: ${nombre}`);
      } else {
        console.log(`🟡 Rol ya existe: ${nombre}`);
      }
    }

    console.log("✅ Roles base creados o actualizados correctamente.");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error al inicializar roles:", error);
    process.exit(1);
  }
};

inicializarRoles();
