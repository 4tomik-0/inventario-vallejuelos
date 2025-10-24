import Salida from "../models/Salida.js";
import Producto from "../models/Producto.js";
import Usuario from "../models/Usuario.js";

export const registrarSalida = async (req, res) => {
  try {
    const { productoId, cantidad, destino, descripcion, usuarioId } = req.body;

    const producto = await Producto.findByPk(productoId);
    if (!producto)
      return res.status(404).json({ mensaje: "Producto no encontrado" });

    if (producto.cantidad < cantidad)
      return res.status(400).json({ mensaje: "Stock insuficiente" });

    // Crear salida
    const salida = await Salida.create({
      productoId,
      cantidad,
      destino,
      descripcion,
      usuarioId,
    });

    // Actualizar cantidad del producto
    producto.cantidad -= cantidad;
    await producto.save();

    res.status(201).json({
      mensaje: "Salida registrada correctamente",
      salida,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al registrar salida", error });
  }
};

export const obtenerSalidas = async (req, res) => {
  try {
    const salidas = await Salida.findAll({
      include: [Producto, Usuario],
    });
    res.json(salidas);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener salidas", error });
  }
};
