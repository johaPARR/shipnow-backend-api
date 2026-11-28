
import { Router } from "express";
import ProductsController from "../controllers/products.controller.js";

const router = Router();

// Obtener todos los productos
router.get("/", ProductsController.getAll);

// Obtener un producto por ID
router.get("/:id", ProductsController.getById);

// Crear un producto
router.post("/", ProductsController.create);

// Actualizar un producto
router.put("/:id", ProductsController.update);

// Eliminar un producto
router.delete("/:id", ProductsController.delete);

export default router;
