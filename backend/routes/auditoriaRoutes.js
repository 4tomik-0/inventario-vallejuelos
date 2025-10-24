import express from "express";
import {
  registrarAccion,
  obtenerAuditoria,
} from "../controllers/auditoriaController.js";

const router = express.Router();

router.post("/", registrarAccion);
router.get("/", obtenerAuditoria);

export default router;

