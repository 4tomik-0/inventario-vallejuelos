import Producto from "../models/Producto.js";
import Categoria from "../models/Categoria.js";

// ✅ Crear producto
export const crearProducto = async (req, res) => {
  try {
    const { categoriaId } = req.body;

    if (categoriaId) {
      const categoria = await Categoria.findByPk(categoriaId);
      if (!categoria)
        return res.status(404).json({ mensaje: "La categoría no existe" });
    }

    const producto = await Producto.create(req.body);
    res.status(201).json(producto);
  } catch (error) {
    console.error("❌ Error al crear producto:", error);
    res.status(500).json({ mensaje: "Error al crear producto", error });
  }
};

// ✅ Obtener productos (con nombre de categoría)
export const obtenerProductos = async (req, res) => {
  try {
    const productos = await Producto.findAll({
      include: {
        model: Categoria,
        as: "categoria",
        attributes: ["id", "nombre"],
      },
    });
    res.json(productos);
  } catch (error) {
    console.error("❌ Error al obtener productos:", error);
    res.status(500).json({ mensaje: "Error al obtener productos", error });
  }
};

// ✅ Eliminar producto
export const eliminarProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const producto = await Producto.findByPk(id);
    if (!producto)
      return res.status(404).json({ mensaje: "Producto no encontrado" });

    await producto.destroy();
    res.json({ mensaje: "Producto eliminado correctamente" });
  } catch (error) {
    console.error("❌ Error al eliminar producto:", error);
    res.status(500).json({ mensaje: "Error al eliminar producto", error });
  }
};

// ✅ Actualizar producto
export const actualizarProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const producto = await Producto.findByPk(id);
    if (!producto)
      return res.status(404).json({ mensaje: "Producto no encontrado" });

    await producto.update(req.body);
    res.json(producto);
  } catch (error) {
    console.error("❌ Error al actualizar producto:", error);
    res.status(500).json({ mensaje: "Error al actualizar producto", error });
  }
};
