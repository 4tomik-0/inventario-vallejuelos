import Configuracion from "../models/Configuracion.js";

export const obtenerConfiguracion = async (req, res) => {
  try {
    const config = await Configuracion.findOne({ where: { id: 1 } });
    if (!config) return res.status(404).json({ mensaje: "Configuración no encontrada" });
    res.json(config);
  } catch (error) {
    console.error("Error al obtener configuración:", error);
    res.status(500).json({ mensaje: "Error al obtener configuración" });
  }
};

export const actualizarConfiguracion = async (req, res) => {
  try {
    const { nombre_sistema, moneda, correo_contacto, color_primario } = req.body;
    const config = await Configuracion.findOne({ where: { id: 1 } });

    if (!config) {
      await Configuracion.create({ id: 1, nombre_sistema, moneda, correo_contacto, color_primario });
      return res.json({ mensaje: "Configuración creada correctamente" });
    }

    await config.update({ nombre_sistema, moneda, correo_contacto, color_primario });
    res.json({ mensaje: "Configuración actualizada correctamente" });
  } catch (error) {
    console.error("Error al actualizar configuración:", error);
    res.status(500).json({ mensaje: "Error al actualizar configuración" });
  }
};

