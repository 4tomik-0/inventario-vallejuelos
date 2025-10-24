import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import Rol from "./Rol.js";

const Usuario = sequelize.define(
  "usuarios",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    rolId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "rols",
        key: "id",
      },
    },
  },
  {
    timestamps: true, // ✅ incluye createdAt y updatedAt
    tableName: "usuarios",
  }
);

// 🔗 Relación: Un usuario pertenece a un rol
Usuario.belongsTo(Rol, {
  foreignKey: "rolId",
  as: "rol",
});

export default Usuario;
