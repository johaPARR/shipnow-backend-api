import { Router } from "express";
import UsersController from "../controllers/users.controller.js";

const router = Router();

// Obtener todos los usuarios
router.get("/", UsersController.getAll);

// Obtener un usuario por ID
router.get("/:id", UsersController.getById);

// Crear un usuario
router.post("/", UsersController.create);

// Actualizar un usuario
router.put("/:id", UsersController.update);

// Eliminar un usuario
router.delete("/:id", UsersController.delete);

export default router;