
import { Router } from "express";

import productsRoutes from "./products.routes.js";
import usersRoutes from "./users.routes.js";
import mocksRoutes from "./mocks.routes.js";

const router = Router();

// Rutas de productos
router.use("/products", productsRoutes);

// Rutas de usuarios
router.use("/users", usersRoutes);

// Rutas de mocking
router.use("/mocks", mocksRoutes);

export default router;
