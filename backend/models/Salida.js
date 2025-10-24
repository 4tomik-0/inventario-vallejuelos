import { DataTypes } from "sequelize";
import db from "../config/db.js";
import Producto from "./Producto.js";
import Usuario from "./Usuario.js";

const Salida = db.define("salida", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  cantidad: { type: DataTypes.INTEGER, allowNull: false },
  fecha: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  destino: { type: DataTypes.STRING(255) },
  descripcion: { type: DataTypes.STRING(255) },
});

Producto.hasMany(Salida, { foreignKey: "productoId" });
Salida.belongsTo(Producto, { foreignKey: "productoId" });

Usuario.hasMany(Salida, { foreignKey: "usuarioId" });
Salida.belongsTo(Usuario, { foreignKey: "usuarioId" });

export default Salida;
