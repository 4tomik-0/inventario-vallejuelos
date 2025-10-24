import express from "express";
import {
  crearFactura,
  obtenerFacturas,
} from "../controllers/facturaController.js";

const router = express.Router();

router.post("/", crearFactura);
router.get("/", obtenerFacturas);

export default router;

