import Usuario from "../models/Usuario.js";
import Rol from "../models/Rol.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// 🔹 Registrar nuevo usuario
export const registrarUsuario = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;

    // Validar datos obligatorios
    if (!nombre || !email || !password) {
      return res.status(400).json({ mensaje: "⚠️ Todos los campos son obligatorios." });
    }

    // Verificar si el correo ya existe
    const existe = await Usuario.findOne({ where: { email } });
    if (existe)
      return res.status(400).json({ mensaje: "⚠️ Este correo ya está registrado." });

    // Encriptar contraseña
    const hashed = await bcrypt.hash(password, 10);

    // Crear usuario (inactivo hasta aprobación)
    await Usuario.create({
      nombre,
      email,
      password: hashed,
      activo: false,
    });

    res.status(201).json({
      mensaje: "✅ Usuario registrado correctamente. Espera aprobación del administrador.",
    });
  } catch (error) {
    console.error("❌ Error al registrar usuario:", error);
    res.status(500).json({ mensaje: "❌ Error interno del servidor." });
  }
};

// 🔹 Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const usuario = await Usuario.findOne({
      where: { email },
      include: { model: Rol, as: "rol" },
    });

    if (!usuario)
      return res.status(404).json({ mensaje: "❌ Usuario no encontrado." });

    if (!usuario.activo)
      return res.status(403).json({ mensaje: "⚠️ Tu cuenta aún no ha sido aprobada." });

    const esValido = await bcrypt.compare(password, usuario.password);
    if (!esValido)
      return res.status(403).json({ mensaje: "⚠️ Contraseña incorrecta." });

    const token = jwt.sign(
      {
        id: usuario.id,
        rol: usuario.rol?.nombre?.toLowerCase() || "empleado",
        email: usuario.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      mensaje: "Inicio de sesión exitoso.",
      token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol?.nombre?.toLowerCase() || "empleado",
      },
    });
  } catch (error) {
    console.error("❌ Error en login:", error);
    res.status(500).json({ mensaje: "Error interno del servidor." });
  }
};

// 🔹 Perfil autenticado
export const perfil = async (req, res) => {
  try {
    const usuario = await Usuario.findByPk(req.usuario.id, {
      include: { model: Rol, as: "rol" },
      attributes: { exclude: ["password"] },
    });

    if (!usuario)
      return res.status(404).json({ mensaje: "Usuario no encontrado." });

    res.json(usuario);
  } catch (error) {
    console.error("❌ Error al obtener perfil:", error);
    res.status(500).json({ mensaje: "Error interno del servidor." });
  }
};
