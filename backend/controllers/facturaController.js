import Factura from "../models/Factura.js";
import Usuario from "../models/Usuario.js";

export const crearFactura = async (req, res) => {
  try {
    const { numero, total, usuarioId } = req.body;

    const usuario = await Usuario.findByPk(usuarioId);
    if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado" });

    const factura = await Factura.create({ numero, total, usuarioId });
    res.status(201).json({
      mensaje: "Factura creada correctamente",
      factura
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al crear factura", error });
  }
};

export const obtenerFacturas = async (req, res) => {
  try {
    const facturas = await Factura.findAll({ include: Usuario });
    res.json(facturas);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener facturas", error });
  }
};

