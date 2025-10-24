import { DataTypes } from "sequelize";
import db from "../config/db.js";
import Categoria from "./Categoria.js";

const Producto = db.define("producto", {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  categoriaId: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  precio: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  cantidad: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  stock_minimo: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  proveedor: {
    type: DataTypes.STRING,
    allowNull: true,
  },
});

// ✅ Relación con alias para incluir la categoría en las consultas
Producto.belongsTo(Categoria, {
  foreignKey: "categoriaId",
  as: "categoria",
});

export default Producto;
