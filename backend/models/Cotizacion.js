import { DataTypes } from "sequelize";
import db from "../config/db.js";
import Usuario from "./Usuario.js";

const Cotizacion = db.define("cotizacion", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  cliente: { type: DataTypes.STRING(100), allowNull: false },
  total_estimado: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  fecha: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  estado: { type: DataTypes.STRING(50), defaultValue: "Pendiente" },
});

Usuario.hasMany(Cotizacion, { foreignKey: "usuarioId" });
Cotizacion.belongsTo(Usuario, { foreignKey: "usuarioId" });

export default Cotizacion;
