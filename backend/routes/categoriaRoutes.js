import express from "express";
import {
  crearCategoria,
  obtenerCategorias,
  eliminarCategoria,
} from "../controllers/categoriaController.js";

const router = express.Router();

router.post("/", crearCategoria);
router.get("/", obtenerCategorias);
router.delete("/:id", eliminarCategoria);

export default router;
