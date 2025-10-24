import { DataTypes } from "sequelize";
import db from "../config/db.js";
import Usuario from "./Usuario.js";

const Auditoria = db.define("auditoria", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  accion: { type: DataTypes.STRING(100), allowNull: false },
  descripcion: { type: DataTypes.STRING(255) },
  fecha: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
});

Usuario.hasMany(Auditoria, { foreignKey: "usuarioId" });
Auditoria.belongsTo(Usuario, { foreignKey: "usuarioId" });

export default Auditoria;
