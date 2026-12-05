
import express from "express";
import routes from "./routes/index.js";
import {
    errorHandler,
    notFoundHandler
} from "./middlewares/error.middleware.js";
import {
    HTTP_STATUS,
    RESPONSE_STATUS,
    SUCCESS_MESSAGES
} from "./constants/index.js";

const app = express();

// Middlewares globales
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas principales de la API
app.use("/api", routes);

// Ruta para verificar que la API está funcionando
app.get("/health", (req, res) => {
    return res.status(HTTP_STATUS.OK).json({
        status: RESPONSE_STATUS.SUCCESS,
        message: SUCCESS_MESSAGES.API_RUNNING
    });
});

// Manejo de rutas inexistentes
app.use(notFoundHandler);

// Manejo centralizado de errores (siempre al final)
app.use(errorHandler);

export default app;

/*
    APP.JS - RESPONSABILIDADES

    1. Configura la aplicación Express.
    2. Registra los middlewares globales.
    3. Configura el procesamiento de datos JSON y URL-encoded.
    4. Conecta las rutas principales de la API.
    5. Define el endpoint de health check.
    6. Registra el manejo de rutas inexistentes (404) y el
       manejo centralizado de errores.

    IMPORTANTE:
    Este archivo configura la aplicación, pero no inicia
    el servidor. Esa responsabilidad corresponde a server.js.
*/