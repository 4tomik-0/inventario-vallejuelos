import Rol from "../models/Rol.js";

export const obtenerRoles = async (req, res) => {
  try {
    const roles = await Rol.findAll();
    res.json(roles);
  } catch (error) {
    console.error("Error al obtener roles:", error);
    res.status(500).json({ mensaje: "Error al obtener roles" });
  }
};

