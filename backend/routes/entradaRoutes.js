import express from "express";
import { crearEntrada, obtenerEntradas } from "../controllers/entradaController.js";

const router = express.Router();

router.get("/", obtenerEntradas);
router.post("/", crearEntrada);

export default router;
