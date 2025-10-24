import { DataTypes } from "sequelize";
import db from "../config/db.js";

const Rol = db.define(
  "rols", // 👈 importante: en plural
  {
    id: { 
      type: DataTypes.INTEGER, 
      primaryKey: true, 
      autoIncrement: true 
    },
    nombre: { 
      type: DataTypes.STRING(50), 
      allowNull: false 
    },
  },
  {
    tableName: "rols", // 👈 aseguramos que use este nombre en la DB
    timestamps: true,  // opcional: agrega createdAt y updatedAt
  }
);

export default Rol;



