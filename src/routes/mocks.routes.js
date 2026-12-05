
import { Router } from "express";
import MocksController from "../controllers/mocks.controller.js";

const router = Router();

// Obtener usuarios ficticios
router.get("/users", MocksController.getUsers);

// Obtener pedidos ficticios
router.get("/orders", MocksController.getOrders);

// Obtener entregas ficticias
router.get("/deliveries", MocksController.getDeliveries);

// Obtener todos los datos ficticios
router.get("/all", MocksController.getAll);

// Insertar datos de prueba en MongoDB
router.post("/seed", MocksController.seed);

export default router;
