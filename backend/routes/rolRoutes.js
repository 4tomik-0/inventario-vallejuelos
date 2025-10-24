import express from "express";
import { obtenerRoles } from "../controllers/rolController.js";
import verificarToken from "../middleware/verificarToken.js";

const router = express.Router();

// Ruta para obtener los roles desde la base de datos
router.get("/", verificarToken, obtenerRoles);

export default router;

