import Entrada from "../models/Entrada.js";
import Producto from "../models/Producto.js";

// ✅ Crear una entrada y actualizar el stock del producto
export const crearEntrada = async (req, res) => {
  try {
    const { productoId, cantidad, observacion } = req.body;

    const producto = await Producto.findByPk(productoId);
    if (!producto)
      return res.status(404).json({ mensaje: "El producto no existe" });

    // Crear la entrada
    const entrada = await Entrada.create({ productoId, cantidad, observacion });

    // Actualizar stock
    producto.cantidad += Number(cantidad);
    await producto.save();

    res.status(201).json({ mensaje: "Entrada registrada", entrada, producto });
  } catch (error) {
    console.error("❌ Error al registrar entrada:", error);
    res.status(500).json({ mensaje: "Error al registrar entrada", error });
  }
};

// ✅ Obtener todas las entradas (con producto asociado)
export const obtenerEntradas = async (req, res) => {
  try {
    const entradas = await Entrada.findAll({
      include: {
        model: Producto,
        as: "producto",
        attributes: ["id", "nombre"],
      },
      order: [["createdAt", "DESC"]],
    });
    res.json(entradas);
  } catch (error) {
    console.error("❌ Error al obtener entradas:", error);
    res.status(500).json({ mensaje: "Error al obtener entradas", error });
  }
};
