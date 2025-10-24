import express from "express";
import {
  registrarSalida,
  obtenerSalidas,
} from "../controllers/salidaController.js";

const router = express.Router();

router.post("/", registrarSalida);
router.get("/", obtenerSalidas);

export default router;
