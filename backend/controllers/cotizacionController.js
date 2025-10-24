import Cotizacion from "../models/Cotizacion.js";
import Usuario from "../models/Usuario.js";

export const crearCotizacion = async (req, res) => {
  try {
    const { cliente, total_estimado, usuarioId } = req.body;

    const usuario = await Usuario.findByPk(usuarioId);
    if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado" });

    const cotizacion = await Cotizacion.create({
      cliente,
      total_estimado,
      usuarioId,
    });

    res.status(201).json({
      mensaje: "Cotización creada correctamente",
      cotizacion,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al crear cotización", error });
  }
};

export const obtenerCotizaciones = async (req, res) => {
  try {
    const cotizaciones = await Cotizacion.findAll({ include: Usuario });
    res.json(cotizaciones);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener cotizaciones", error });
  }
};

