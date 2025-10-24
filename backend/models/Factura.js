import { DataTypes } from "sequelize";
import db from "../config/db.js";
import Usuario from "./Usuario.js";

const Factura = db.define("factura", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  numero: { type: DataTypes.STRING(50), unique: true, allowNull: false },
  fecha: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  total: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
});

Usuario.hasMany(Factura, { foreignKey: "usuarioId" });
Factura.belongsTo(Usuario, { foreignKey: "usuarioId" });

export default Factura;
