import express from "express";
import { obtenerConfiguracion, actualizarConfiguracion } from "../controllers/configController.js";
import verificarToken from "../middleware/verificarToken.js";

const router = express.Router();

// Obtener la configuración actual del sistema
router.get("/", verificarToken, obtenerConfiguracion);

// Actualizar configuración
router.put("/", verificarToken, actualizarConfiguracion);

export default router;

