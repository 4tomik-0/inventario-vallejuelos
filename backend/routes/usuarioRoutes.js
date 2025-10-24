import express from "express";
import {
  obtenerUsuarios,
  obtenerUsuarioPorId,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario,
  obtenerPendientes,
  aprobarUsuario,
  rechazarUsuario,
} from "../controllers/usuarioController.js";
import verificarToken from "../middleware/verificarToken.js";
import { verificarRol } from "../middleware/verificarRol.js";

const router = express.Router();

/* =====================================================
   👤 RUTAS DE USUARIOS — CONTROL TOTAL DE ROLES
===================================================== */

/* =====================================================
   🔸 RUTAS DE APROBACIÓN DE NUEVOS USUARIOS (solo admin)
===================================================== */

// ✅ Obtener usuarios pendientes
router.get(
  "/pendientes",
  verificarToken,
  verificarRol(["admin"]),
  obtenerPendientes
);

// ✅ Aprobar usuario (activar cuenta y asignar rol)
router.put(
  "/aprobar/:id",
  verificarToken,
  verificarRol(["admin"]),
  aprobarUsuario
);

// ✅ Rechazar usuario (eliminar registro)
router.delete(
  "/rechazar/:id",
  verificarToken,
  verificarRol(["admin"]),
  rechazarUsuario
);

/* =====================================================
   🔸 CRUD GENERAL DE USUARIOS
===================================================== */

// 🔹 Obtener todos los usuarios
router.get("/", verificarToken, verificarRol(["admin", "supervisor"]), obtenerUsuarios);

// 🔹 Obtener usuario por ID (solo admin o el mismo usuario)
router.get(
  "/:id",
  verificarToken,
  async (req, res, next) => {
    const { id } = req.params;
    const rol = req.usuario.rol?.toLowerCase();
    if (rol === "admin" || req.usuario.id === parseInt(id)) {
      return next();
    } else {
      return res
        .status(403)
        .json({ mensaje: "🚫 No tienes permiso para ver este usuario." });
    }
  },
  obtenerUsuarioPorId
);

// 🔹 Crear usuario (solo admin)
router.post("/", verificarToken, verificarRol(["admin"]), crearUsuario);

// 🔹 Actualizar usuario (solo admin)
router.put("/:id", verificarToken, verificarRol(["admin"]), actualizarUsuario);

// 🔹 Eliminar usuario (solo admin)
router.delete("/:id", verificarToken, verificarRol(["admin"]), eliminarUsuario);

export default router;
