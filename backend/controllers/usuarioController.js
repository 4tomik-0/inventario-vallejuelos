import Usuario from "../models/Usuario.js";
import Rol from "../models/Rol.js";
import bcrypt from "bcrypt";

/* =====================================================
   👥 CONTROLADOR DE USUARIOS
===================================================== */

// 🔹 Obtener todos los usuarios (admin o supervisor)
export const obtenerUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.findAll({
      include: [{ model: Rol, as: "rol" }],
      attributes: { exclude: ["password"] },
    });
    res.json(usuarios);
  } catch (error) {
    console.error("❌ Error al obtener usuarios:", error);
    res.status(500).json({ mensaje: "Error interno del servidor." });
  }
};

// 🔹 Obtener un usuario por ID (para perfil o admin)
export const obtenerUsuarioPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario = await Usuario.findByPk(id, {
      include: [{ model: Rol, as: "rol" }],
      attributes: { exclude: ["password"] },
    });

    if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado." });

    res.json(usuario);
  } catch (error) {
    console.error("❌ Error al obtener usuario:", error);
    res.status(500).json({ mensaje: "Error interno del servidor." });
  }
};

// 🔹 Crear un nuevo usuario (solo admin)
export const crearUsuario = async (req, res) => {
  try {
    const { nombre, email, password, rolId } = req.body;

    if (!nombre || !email || !password || !rolId) {
      return res.status(400).json({ mensaje: "Faltan datos obligatorios." });
    }

    const existente = await Usuario.findOne({ where: { email } });
    if (existente) return res.status(400).json({ mensaje: "⚠️ El correo ya está registrado." });

    const hashed = await bcrypt.hash(password, 10);
    const nuevoUsuario = await Usuario.create({
      nombre,
      email,
      password: hashed,
      rolId,
      activo: true,
    });

    res.status(201).json({
      mensaje: "✅ Usuario creado correctamente.",
      usuario: { id: nuevoUsuario.id, nombre, email },
    });
  } catch (error) {
    console.error("❌ Error al crear usuario:", error);
    res.status(500).json({ mensaje: "Error interno del servidor." });
  }
};

// 🔹 Actualizar usuario (solo admin)
export const actualizarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, email, password, rolId, activo } = req.body;

    const usuario = await Usuario.findByPk(id);
    if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado." });

    if (password) usuario.password = await bcrypt.hash(password, 10);

    usuario.nombre = nombre || usuario.nombre;
    usuario.email = email || usuario.email;
    usuario.rolId = rolId || usuario.rolId;
    if (activo !== undefined) usuario.activo = activo;

    await usuario.save();
    res.json({ mensaje: "✅ Usuario actualizado correctamente.", usuario });
  } catch (error) {
    console.error("❌ Error al actualizar usuario:", error);
    res.status(500).json({ mensaje: "Error interno del servidor." });
  }
};

// 🔹 Eliminar usuario (solo admin)
export const eliminarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario = await Usuario.findByPk(id);
    if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado." });

    await usuario.destroy();
    res.json({ mensaje: "🗑️ Usuario eliminado correctamente." });
  } catch (error) {
    console.error("❌ Error al eliminar usuario:", error);
    res.status(500).json({ mensaje: "Error interno del servidor." });
  }
};

// 🔹 Obtener usuarios pendientes (para aprobación de nuevos registros)
export const obtenerPendientes = async (req, res) => {
  try {
    const pendientes = await Usuario.findAll({
      where: { activo: false },
      include: [{ model: Rol, as: "rol" }],
      attributes: { exclude: ["password"] },
    });

    res.json(pendientes);
  } catch (error) {
    console.error("❌ Error al obtener pendientes:", error);
    res.status(500).json({ mensaje: "Error interno del servidor." });
  }
};

// 🔹 Aprobar usuario pendiente (asignar rol y activar)
export const aprobarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const { rolId } = req.body;

    const usuario = await Usuario.findByPk(id);
    if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado." });

    usuario.activo = true;
    usuario.rolId = rolId;
    await usuario.save();

    res.json({ mensaje: "✅ Usuario aprobado correctamente." });
  } catch (error) {
    console.error("❌ Error al aprobar usuario:", error);
    res.status(500).json({ mensaje: "Error interno del servidor." });
  }
};

// 🔹 Rechazar usuario pendiente (eliminar registro)
export const rechazarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario = await Usuario.findByPk(id);
    if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado." });

    await usuario.destroy();
    res.json({ mensaje: "🚫 Usuario rechazado y eliminado." });
  } catch (error) {
    console.error("❌ Error al rechazar usuario:", error);
    res.status(500).json({ mensaje: "Error interno del servidor." });
  }
};
