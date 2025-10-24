import { DataTypes } from "sequelize";
import db from "../config/db.js";
import Producto from "./Producto.js";

const Entrada = db.define("entrada", {
  cantidad: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  observacion: {
    type: DataTypes.STRING,
    allowNull: true,
  },
});

Entrada.belongsTo(Producto, { foreignKey: "productoId", as: "producto" });

export default Entrada;
