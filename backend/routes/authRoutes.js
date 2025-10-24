import express from "express";
import { registrarUsuario, login, perfil } from "../controllers/authController.js";
import verificarToken from "../middleware/verificarToken.js";

const router = express.Router();

// 🔹 Registrar usuario (pendiente de aprobación)
router.post("/register", registrarUsuario);

// 🔹 Iniciar sesión
router.post("/login", login);

// 🔹 Obtener perfil del usuario autenticado
router.get("/perfil", verificarToken, perfil);

export default router;
