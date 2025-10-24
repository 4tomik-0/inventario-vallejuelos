import Usuario from "../models/Usuario.js";
import Rol from "../models/Rol.js";

export const verificarRol = (rolesPermitidos = []) => {
  return async (req, res, next) => {
    try {
      if (!req.usuario || !req.usuario.id) {
        return res.status(401).json({ mensaje: "⚠️ Usuario no autenticado o token inválido." });
      }

      // 🔹 Buscar el usuario real en BD (por seguridad adicional)
      const usuario = await Usuario.findByPk(req.usuario.id, {
        include: { model: Rol, as: "rol" },
      });

      if (!usuario || !usuario.activo) {
        return res.status(401).json({ mensaje: "⚠️ Usuario no autorizado o inactivo." });
      }

      const rolUsuario = usuario.rol?.nombre?.toLowerCase();

      // 🔹 Normalizar equivalencias
      const equivalentes = {
        administrador: "admin",
        admin: "admin",
        empleado: "empleado",
        supervisor: "supervisor",
      };
      const rolNormalizado = equivalentes[rolUsuario] || rolUsuario;

      if (!rolesPermitidos.includes(rolNormalizado)) {
        console.log("🚫 Acceso denegado. Rol:", rolNormalizado);
        return res.status(403).json({ mensaje: "🚫 Permisos insuficientes para esta acción." });
      }

      next();
    } catch (error) {
      console.error("❌ Error al verificar rol:", error);
      res.status(500).json({ mensaje: "Error interno del servidor." });
    }
  };
};
