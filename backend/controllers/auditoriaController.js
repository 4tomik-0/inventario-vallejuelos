import Auditoria from "../models/Auditoria.js";
import Usuario from "../models/Usuario.js";

export const registrarAccion = async (req, res) => {
  try {
    const { usuarioId, accion, descripcion } = req.body;
    const usuario = await Usuario.findByPk(usuarioId);

    if (!usuario)
      return res.status(404).json({ mensaje: "Usuario no encontrado" });

    const registro = await Auditoria.create({
      usuarioId,
      accion,
      descripcion,
    });

    res.status(201).json({
      mensaje: "Acción registrada en auditoría",
      registro,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al registrar acción", error });
  }
};

export const obtenerAuditoria = async (req, res) => {
  try {
    const registros = await Auditoria.findAll({ include: Usuario });
    res.json(registros);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener auditoría", error });
  }
};

