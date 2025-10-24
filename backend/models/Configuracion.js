import { DataTypes } from "sequelize";
import db from "../config/db.js";

const Configuracion = db.define("configuracion", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nombre_sistema: {
    type: DataTypes.STRING(100),
    allowNull: false,
    defaultValue: "Inventario Vallejuelos",
  },
  moneda: {
    type: DataTypes.STRING(10),
    allowNull: false,
    defaultValue: "COP",
  },
  correo_contacto: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  color_primario: {
    type: DataTypes.STRING(20),
    allowNull: true,
    defaultValue: "#2563eb",
  },
});

export default Configuracion;

