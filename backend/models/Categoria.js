import { DataTypes } from "sequelize";
import db from "../config/db.js";

const Categoria = db.define("categoria", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(100), allowNull: false },
  descripcion: { type: DataTypes.STRING(255) },
});

export default Categoria;
